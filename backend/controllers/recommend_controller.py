import pickle
import pandas as pd

from flask import jsonify
from sklearn.metrics.pairwise import cosine_similarity

# -----------------------------
# Load trained model
# -----------------------------
movies = pickle.load(open("data/movies.pkl", "rb"))
movie_vectors = pickle.load(open("data/movie_vectors.pkl", "rb"))

print("Recommendation model loaded successfully!")

# -----------------------------
# Recommend Movies
# -----------------------------
def recommend(movie_id):

    # Find selected movie
    movie_index = movies[movies["movieId"] == movie_id].index

    if len(movie_index) == 0:
        return jsonify({
            "success": False,
            "message": "Movie not found"
        }), 404

    movie_index = movie_index[0]

    # Calculate similarity with all movies
    similarity = cosine_similarity(
        movie_vectors[movie_index],
        movie_vectors
    ).flatten()

    # Get top similar movies
    movie_list = sorted(
        enumerate(similarity),
        key=lambda x: x[1],
        reverse=True
    )[1:11]

    recommendations = []

    for i, score in movie_list:

        movie = movies.iloc[i]

        recommendations.append({
            "movieId": int(movie["movieId"]),
            "tmdbId": int(movie["tmdbId"]),
            "title": movie["title"],
            "poster_url": movie["poster_url"],
            "release_date": movie["release_date"],
            "popularity": float(movie["popularity"]),
            "score": round(float(score), 4)
        })

    return jsonify({
        "success": True,
        "movie": movies.iloc[movie_index]["title"],
        "recommendations": recommendations
    })