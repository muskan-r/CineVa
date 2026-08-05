from functools import wraps
from flask import request, jsonify

from utils.jwt_utils import verify_token
from models.user_model import UserModel


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):

        # Get Authorization Header
        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return jsonify({
                "success": False,
                "message": "Token is missing."
            }), 401

        # Check Bearer Token
        if not auth_header.startswith("Bearer "):
            return jsonify({
                "success": False,
                "message": "Invalid token format."
            }), 401

        token = auth_header.split(" ")[1]

        # Verify JWT
        payload = verify_token(token)

        if not payload:
            return jsonify({
                "success": False,
                "message": "Invalid or expired token."
            }), 401

        # Find User
        user = UserModel.find_by_id(payload["user_id"])

        if not user:
            return jsonify({
                "success": False,
                "message": "User not found."
            }), 404

        # Attach user to request
        request.user = user

        return f(*args, **kwargs)

    return decorated