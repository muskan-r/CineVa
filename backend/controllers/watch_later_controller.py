from flask import jsonify, request

from models.watch_later_model import WatchLaterModel
from models.user_model import UserModel


# -----------------------------------
# Add Movie to Watch Later
# -----------------------------------

def add_watch_later(movie_id):

    user = request.user

    # Check if already added
    exists = WatchLaterModel.movie_exists(
        str(user["_id"]),
        movie_id
    )

    if exists:
        return jsonify({
            "success": False,
            "message": "Movie already added to Watch Later."
        }), 400

    WatchLaterModel.add_movie({
        "userId": str(user["_id"]),
        "movieId": movie_id
    })

    return jsonify({
        "success": True,
        "message": "Movie added to Watch Later."
    })


# -----------------------------------
# Get User Watch Later List
# -----------------------------------

def get_watch_later():

    user = request.user

    movies = WatchLaterModel.get_user_movies(
        str(user["_id"])
    )

    return jsonify(movies)


# -----------------------------------
# Remove Movie
# -----------------------------------

def remove_watch_later(movie_id):

    user = request.user

    WatchLaterModel.remove_movie(
        str(user["_id"]),
        movie_id
    )

    return jsonify({
        "success": True,
        "message": "Movie removed from Watch Later."
    })