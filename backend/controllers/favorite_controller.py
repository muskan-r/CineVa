from flask import jsonify, request

from models.user_model import UserModel

import pickle

# Load movies dataset
movies = pickle.load(open("data/movies.pkl", "rb"))


# ---------------------------------------
# Get Favorite Movies
# ---------------------------------------

def get_favorites():

    user = request.user

    favorite_ids = UserModel.get_favorites(user["_id"])

    favorite_movies = movies[
        movies["movieId"].isin(favorite_ids)
    ]

    return jsonify(
        favorite_movies[
            [
                "movieId",
                "tmdbId",
                "title",
                "poster_url",
                "release_date",
                "popularity"
            ]
        ]
        .fillna("")
        .to_dict(orient="records")
    )


# ---------------------------------------
# Add Favorite
# ---------------------------------------

def add_favorite(movie_id):

    user = request.user

    UserModel.add_favorite(
        user["_id"],
        movie_id
    )

    return jsonify({
        "success": True,
        "message": "Movie added to favorites."
    })


# ---------------------------------------
# Remove Favorite
# ---------------------------------------

def remove_favorite(movie_id):

    user = request.user

    UserModel.remove_favorite(
        user["_id"],
        movie_id
    )

    return jsonify({
        "success": True,
        "message": "Movie removed from favorites."
    })