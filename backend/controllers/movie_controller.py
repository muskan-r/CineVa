import pickle
import pandas as pd
from flask import jsonify,request
import ast
from database.db import db


# =====================================================
# Load Datasets Once
# =====================================================

# movies = pickle.load(open("data/movies.pkl", "rb"))
# movies_db = pd.read_csv("data/movies_DB.csv")
# movies_db = movies_db.set_index("movie_id")
# print(movies.columns.tolist())

movies = None
movies_db = None


def load_movie_data():

    global movies, movies_db

    if movies is None:

        print("Loading movie data...")

        movies = pickle.load(
            open("data/movies.pkl", "rb")
        )

        movies_db = pd.read_csv(
            "data/movies_DB.csv"
        )

        movies_db = movies_db.set_index(
            "movie_id"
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
    # Fast lookup in movies_DB
    # -----------------------------

    if tmdb_id not in movies_db.index:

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

    details = movies_db.loc[tmdb_id]

    # -----------------------------
    # Parse JSON-like fields
    # -----------------------------

    def parse_field(value, default):

        if pd.isna(value):
            return default

        try:
            return ast.literal_eval(value)

        except:
            return default

    cast = parse_field(details.get("cast"), [])

    genres = parse_field(details.get("genres"), [])

    posters = parse_field(details.get("poster_urls"), [])

    videos = parse_field(details.get("video_keys"), [])

    reviews = parse_field(details.get("review_texts"), [])

    external_ids = parse_field(details.get("external_ids"), {})

    # -----------------------------
    # Final Response
    # -----------------------------

    return jsonify({

        "success": True,

        "movieId": int(movie["movieId"]),

        "tmdbId": tmdb_id,

        "title": details["title"],

        "overview": details["overview"],

        "genres": genres,

        "director": details["director"],

        "cast": cast,

        "poster_url": details["poster_url"],

        "poster_urls": posters,

        "release_date": details["release_date"],

        "runtime": (
            int(details["runtime"])
            if pd.notna(details["runtime"])
            else None
        ),

        "budget": (
            int(details["budget"])
            if pd.notna(details["budget"])
            else None
        ),

        "revenue": (
            int(details["revenue"])
            if pd.notna(details["revenue"])
            else None
        ),

        "tagline": (
            None
            if pd.isna(details["tagline"])
            else details["tagline"]
        ),

        "review_texts": reviews,

        "video_keys": videos,

        "external_ids": external_ids,

        "certification": (
            None
            if pd.isna(details["certification"])
            else details["certification"]
        ),

        "popularity": float(details["popularity"])

    })


    # -----------------------------
    # Parse JSON-like fields
    # -----------------------------

    # def parse_field(value, default):

    #     if pd.isna(value):

    #         return default


    #     try:

    #         return ast.literal_eval(value)


    #     except:

    #         return default



    # cast = parse_field(
    #     details.get("cast"),
    #     []
    # )


    # genres = parse_field(
    #     details.get("genres"),
    #     []
    # )


    # posters = parse_field(
    #     details.get("poster_urls"),
    #     []
    # )


    # videos = parse_field(
    #     details.get("video_keys"),
    #     []
    # )


    # reviews = parse_field(
    #     details.get("review_texts"),
    #     []
    # )


    # external_ids = parse_field(
    #     details.get("external_ids"),
    #     {}
    # )



    # # -----------------------------
    # # Final Response
    # # -----------------------------

    # return jsonify({

    #     "success": True,


    #     "movieId":
    #         int(movie["movieId"]),


    #     "tmdbId":
    #         tmdb_id,


    #     "title":
    #         details["title"],


    #     "overview":
    #         details["overview"],


    #     "genres":
    #         genres,


    #     "director":
    #         details["director"],


    #     "cast":
    #         cast,


    #     "poster_url":
    #         details["poster_url"],


    #     "poster_urls":
    #         posters,


    #     "release_date":
    #         details["release_date"],


    #     "runtime":
    #         int(details["runtime"])
    #         if pd.notna(details["runtime"])
    #         else None,


    #     "budget":
    #         int(details["budget"])
    #         if pd.notna(details["budget"])
    #         else None,


    #     "revenue":
    #         int(details["revenue"])
    #         if pd.notna(details["revenue"])
    #         else None,


    #     "tagline":
    #         None
    #         if pd.isna(details["tagline"])
    #         else details["tagline"],


    #     "review_texts":
    #         reviews,


    #     "video_keys":
    #         videos,


    #     "external_ids":
    #         external_ids,


    #     "certification":
    #         None
    #         if pd.isna(details["certification"])
    #         else details["certification"],


    #     "popularity":
    #         float(details["popularity"])

    # })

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

# --------------------------------------------------
# Get Movies By Genre
# --------------------------------------------------

def get_movies_by_genre(genre):

    load_movie_data()

    results = []

    # Normalize genre
    genre = genre.lower()


    for _, movie in movies.iterrows():

        tmdb_id = movie["tmdbId"]


        # Since movies_db is indexed by movie_id
        if tmdb_id not in movies_db.index:
            continue


        details = movies_db.loc[tmdb_id]


        genres = details.get("genres", "")


        if genre in str(genres).lower():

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