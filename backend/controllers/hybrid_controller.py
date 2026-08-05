import pickle
import joblib
import numpy as np

from flask import jsonify
from sklearn.metrics.pairwise import cosine_similarity

# -----------------------------
# Load Required Files
# -----------------------------

movies = pickle.load(open("data/movies.pkl", "rb"))

movie_vectors = pickle.load(open("data/movie_vectors.pkl", "rb"))

svd_model = joblib.load("data/svd_model.pkl")

trainset = joblib.load("data/trainset.pkl")

print("Hybrid Recommendation Model Loaded Successfully!")

# -------------------------------------------------------
# Hybrid Recommendation
# -------------------------------------------------------

def hybrid_recommend(movie_id, user_id):

    # Find movie index
    movie_index = movies[movies["movieId"] == movie_id].index

    if len(movie_index) == 0:

        return jsonify({
            "success": False,
            "message": "Movie not found"
        }), 404

    movie_index = movie_index[0]

    # -----------------------------
    # Content Similarity
    # -----------------------------

    similarity = cosine_similarity(
        movie_vectors[movie_index],
        movie_vectors
    ).flatten()

    recommendations = []

    # -----------------------------
    # Calculate Hybrid Score
    # -----------------------------

    for i in range(len(movies)):

        if i == movie_index:
            continue

        movie = movies.iloc[i]

        content_score = float(similarity[i])

        try:
            svd_score = svd_model.predict(
                uid=user_id,
                iid=int(movie["movieId"])
            ).est

            # Normalize 0-1
            svd_score = svd_score / 5.0

        except:

            svd_score = 0

        hybrid_score = (
            0.60 * content_score
            +
            0.40 * svd_score
        )

        recommendations.append({

            "movieId": int(movie["movieId"]),

            "tmdbId": int(movie["tmdbId"]),

            "title": movie["title"],

            "poster_url": movie["poster_url"],

            "release_date": movie["release_date"],

            "popularity": float(movie["popularity"]),

            "content_score": round(content_score, 4),

            "svd_score": round(svd_score, 4),

            "hybrid_score": round(hybrid_score, 4)

        })

    # -----------------------------
    # Sort by Hybrid Score
    # -----------------------------

    recommendations = sorted(

        recommendations,

        key=lambda x: x["hybrid_score"],

        reverse=True

    )[:10]

    return jsonify({

        "success": True,

        "movie": movies.iloc[movie_index]["title"],

        "recommendations": recommendations

    })