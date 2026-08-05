from flask import Blueprint
from controllers.search_controller import search_movies

search_bp = Blueprint("search_bp", __name__)

search_bp.route("/search", methods=["GET"])(search_movies)