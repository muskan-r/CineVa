from flask import Blueprint

from controllers.hybrid_controller import hybrid_recommend

hybrid_bp = Blueprint("hybrid", __name__)

# --------------------------------------------------
# Hybrid Recommendation
# --------------------------------------------------
# URL:
# /api/hybrid/<movie_id>/<user_id>
# --------------------------------------------------

@hybrid_bp.route("/<int:movie_id>/<int:user_id>", methods=["GET"])
def recommend(movie_id, user_id):

    return hybrid_recommend(movie_id, user_id)