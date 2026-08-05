from flask import Blueprint

from controllers.favorite_controller import (
    get_favorites,
    add_favorite,
    remove_favorite
)

from middleware.auth_middleware import token_required

favorite_bp = Blueprint("favorite_bp", __name__)

# ---------------------------------------
# Favorites Routes
# ---------------------------------------

favorite_bp.route(
    "/favorites",
    methods=["GET"]
)(
    token_required(get_favorites)
)

favorite_bp.route(
    "/favorites/<int:movie_id>",
    methods=["POST"]
)(
    token_required(add_favorite)
)

favorite_bp.route(
    "/favorites/<int:movie_id>",
    methods=["DELETE"]
)(
    token_required(remove_favorite)
)