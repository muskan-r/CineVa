import pickle
import pandas as pd
from flask import jsonify, request
from database.db import db


# =====================================================
# Load Datasets Once
# =====================================================

# Only movies.pkl is loaded into memory now.
# movies_DB.csv has been migrated into the "movies_details" MongoDB
# collection (see migrate_movies_db.py) and is queried on demand instead.

movies = None


def load_movie_data():

    global movies

    if movies is None:

        print("Loading movie data...")

        movies = pickle.load(
            open("data/movies.pkl", "rb")
        )

        print("Movie data loaded!")


# =====================================================
# Helper Function
# =====================================================

def movie_response(df):

    return jsonify(
        df[
            [
                "movieId",
                "tmdbId",
                "title",
                "poster_url",
                "release_date",
                "popularity",
            ]
        ]
        .fillna("")
        .to_dict(orient="records")
    )


# =====================================================
# GET ALL MOVIES
# =====================================================

def get_movies():

    load_movie_data()

    result = movies.head(20)

    return movie_response(result)



# =====================================================
# TRENDING MOVIES
# =====================================================

def get_trending_movies():

    load_movie_data()

    result = (
        movies
        .sort_values(
            by="popularity",
            ascending=False
        )
        .head(20)
    )

    return movie_response(result)



# =====================================================
# TOP RATED MOVIES
# =====================================================

def get_top_rated_movies():

    load_movie_data()

    if "vote_average" in movies.columns:

        result = (
            movies
            .sort_values(
                by="vote_average",
                ascending=False
            )
            .head(20)
        )

    else:

        result = (
            movies
            .sort_values(
                by="popularity",
                ascending=False
            )
            .head(20)
        )


    return movie_response(result)



# =====================================================
# LATEST MOVIES
# =====================================================

def get_latest_movies():

    load_movie_data()

    result = (
        movies
        .sort_values(
            by="release_date",
            ascending=False
        )
        .head(20)
    )

    return movie_response(result)



# =====================================================
# GET SINGLE MOVIE
# =====================================================

def get_movie(movie_id):

    load_movie_data()

    # Convert URL parameter to integer
    try:
        movie_id = int(movie_id)

    except:
        return jsonify({
            "success": False,
            "message": "Invalid movie id"
        }), 400

    # -----------------------------
    # Find movie from movies.pkl
    # -----------------------------

    movie = movies[movies["movieId"] == movie_id]

    if movie.empty:
        return jsonify({
            "success": False,
            "message": "Movie not found"
        }), 404

    movie = movie.iloc[0]

    tmdb_id = int(movie["tmdbId"])

    # -----------------------------
    # Lookup in MongoDB instead of movies_DB.csv
    # -----------------------------

    details = db["movies_details"].find_one({"movie_id": tmdb_id})

    if details is None:

        return jsonify({

            "success": True,

            "movieId": int(movie["movieId"]),
            "tmdbId": tmdb_id,
            "title": movie["title"],
            "overview": "No description available",
            "genres": [],
            "director": "Unknown",
            "cast": [],
            "poster_url": movie["poster_url"],
            "poster_urls": [],
            "release_date": movie["release_date"],
            "runtime": None,
            "budget": None,
            "revenue": None,
            "tagline": None,
            "review_texts": [],
            "video_keys": [],
            "external_ids": {},
            "certification": None,
            "popularity": float(movie["popularity"])

        })

    # -----------------------------
    # Final Response
    # -----------------------------
    # Fields are already native Python types / lists / dicts because they
    # were stored that way during migration, so no ast.literal_eval or
    # pd.isna checks are needed here anymore.

    details.pop("_id", None)

    return jsonify({

        "success": True,

        "movieId": int(movie["movieId"]),

        "tmdbId": tmdb_id,

        "title": details.get("title"),

        "overview": details.get("overview"),

        "genres": details.get("genres", []),

        "director": details.get("director"),

        "cast": details.get("cast", []),

        "poster_url": details.get("poster_url"),

        "poster_urls": details.get("poster_urls", []),

        "release_date": details.get("release_date"),

        "runtime": details.get("runtime"),

        "budget": details.get("budget"),

        "revenue": details.get("revenue"),

        "tagline": details.get("tagline"),

        "review_texts": details.get("review_texts", []),

        "video_keys": details.get("video_keys", []),

        "external_ids": details.get("external_ids", {}),

        "certification": details.get("certification"),

        "popularity": float(details.get("popularity", 0) or 0)

    })

# --------------------------------------------------
# Search Movies
# --------------------------------------------------
def search_movies():

    query = request.args.get("q")


    if not query:
        return jsonify([])



    movies_collection = db["movies"]


    results = movies_collection.find(
        {
            "title": {
                "$regex": query,
                "$options": "i"
            }
        }
    ).limit(20)



    movies_result = []


    for movie in results:

        movies_result.append({

            "movieId": movie.get("movieId"),
            "title": movie.get("title"),
            "poster": movie.get("poster"),
            "overview": movie.get("overview"),
            "genres": movie.get("genres")

        })


    return jsonify(movies_result)  

   # --------------------------------------------------
# Get Movies By Genre
# --------------------------------------------------

def get_movies_by_genre(genre):

    load_movie_data()

    # Ask MongoDB which tmdb ids match this genre, instead of looping
    # through every row of a CSV-backed DataFrame in Python.
    matching_docs = db["movies_details"].find(
        {"genres": {"$regex": genre, "$options": "i"}},
        {"movie_id": 1}
    )

    tmdb_id_set = {doc["movie_id"] for doc in matching_docs}

    results = []

    for _, movie in movies.iterrows():

        if movie["tmdbId"] in tmdb_id_set:

            results.append({

                "movieId": int(movie["movieId"]),
                "tmdbId": int(movie["tmdbId"]),
                "title": movie["title"],
                "poster_url": movie["poster_url"],
                "release_date": movie["release_date"],
                "popularity": float(movie["popularity"])

            })

        if len(results) >= 20:
            break

    return jsonify(results)