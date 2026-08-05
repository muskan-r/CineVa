from flask import request, jsonify

from models.user_model import UserModel
from utils.password_utils import hash_password,verify_password
from utils.jwt_utils import generate_token



def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    # Validation
    if not name or not email or not password:
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    # Check if email already exists
    if UserModel.email_exists(email):
        return jsonify({
            "success": False,
            "message": "Email already registered."
        }), 409

    # Hash password
    hashed_password = hash_password(password)

    # Create user object
    user = {
        "name": name,
        "email": email,
        "password": hashed_password
    }

    # Save to MongoDB
    user_id = UserModel.create_user(user)

    return jsonify({
        "success": True,
        "message": "User registered successfully.",
        "user_id": user_id
    }), 201

def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    # Validate input
    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Email and password are required."
        }), 400

    # Find user
    user = UserModel.find_by_email(email)

    if not user:
        return jsonify({
            "success": False,
            "message": "Invalid email or password."
        }), 401

    # Verify password
    if not verify_password(password, user["password"]):
        return jsonify({
            "success": False,
            "message": "Invalid email or password."
        }), 401

    # Generate JWT Token
    token = generate_token(user["_id"])

    return jsonify({
        "success": True,
        "message": "Login successful.",
        "token": token,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"]
        }
    }), 200

def get_current_user():

    user = request.user

    return jsonify({
        "success": True,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"]
        }
    }), 200