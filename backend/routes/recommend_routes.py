from flask import Blueprint
from controllers.recommend_controller import recommend

recommend_bp = Blueprint("recommend_bp", __name__)

recommend_bp.route("/recommend/<int:movie_id>", methods=["GET"])(recommend)