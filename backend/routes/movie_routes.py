from flask import Blueprint

from controllers.movie_controller import (
    get_movies,
    get_movie,
    get_trending_movies,
    get_top_rated_movies,
    get_latest_movies,
    get_movies_by_genre
)

movie_bp = Blueprint("movie_bp", __name__)

# --------------------------------------------------
# Movies
# --------------------------------------------------

# All Movies
movie_bp.route("/movies", methods=["GET"])(get_movies)

# Trending Movies
movie_bp.route("/movies/trending", methods=["GET"])(get_trending_movies)

# Top Rated Movies
movie_bp.route("/movies/top-rated", methods=["GET"])(get_top_rated_movies)

# Latest Movies
movie_bp.route("/movies/latest", methods=["GET"])(get_latest_movies)

# Single Movie Details
movie_bp.route("/movie/<int:movie_id>", methods=["GET"])(get_movie)

# Movies By Genre
movie_bp.route("/movies/genre/<genre>",methods=["GET"])(get_movies_by_genre)