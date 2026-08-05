from flask import Blueprint

from controllers.watch_later_controller import (
    add_watch_later,
    get_watch_later,
    remove_watch_later
)

from middleware.auth_middleware import token_required

watch_later_bp = Blueprint("watch_later_bp", __name__)

# -----------------------------
# Add Movie to Watch Later
# -----------------------------
watch_later_bp.route(
    "/watchlater/add/<int:movie_id>",
    methods=["POST"]
)(
    token_required(add_watch_later)
)

# -----------------------------
# Get User Watch Later List
# -----------------------------
watch_later_bp.route(
    "/watchlater",
    methods=["GET"]
)(
    token_required(get_watch_later)
)

# -----------------------------
# Remove Movie from Watch Later
# -----------------------------
watch_later_bp.route(
    "/watchlater/<int:movie_id>",
    methods=["DELETE"]
)(
    token_required(remove_watch_later)
)