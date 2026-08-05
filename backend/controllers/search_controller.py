import pickle
from flask import jsonify, request

# Load trained movies dataset
movies = pickle.load(open("data/movies.pkl", "rb"))

def search_movies():

    query = request.args.get("query", "").strip().lower()

    if query == "":
        return jsonify([])

    # Search movie titles (case-insensitive)
    results = movies[
        movies["title"].str.lower().str.contains(query, na=False)
    ]

    # Return only first 10 matches
    results = results.head(10)

    movie_list = []

    for _, movie in results.iterrows():

        movie_list.append({
            "movieId": int(movie["movieId"]),
            "tmdbId": int(movie["tmdbId"]),
            "title": movie["title"],
            "poster_url": movie["poster_url"],
            "release_date": movie["release_date"],
            "popularity": float(movie["popularity"])
        })

    return jsonify(movie_list)