import subprocess
import sys

subprocess.run([sys.executable, "download_models.py"])
from flask import Flask
from flask_cors import CORS

from config import Config
from database.db import db


# Routes
from routes.auth_routes import auth_bp
from routes.movie_routes import movie_bp
from routes.recommend_routes import recommend_bp
from routes.search_routes import search_bp
from routes.hybrid_routes import hybrid_bp
from routes.favorite_routes import favorite_bp
from routes.watch_later_routes import watch_later_bp

app = Flask(__name__)

app.config.from_object(Config)

from flask_cors import CORS

from flask_cors import CORS

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "https://cineva-olive.vercel.app"
            ]
        }
    },
    supports_credentials=True
)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(movie_bp, url_prefix="/api")
app.register_blueprint(recommend_bp, url_prefix="/api")
app.register_blueprint(search_bp, url_prefix="/api")
app.register_blueprint(hybrid_bp, url_prefix="/api/hybrid")
app.register_blueprint(favorite_bp, url_prefix="/api")
app.register_blueprint(watch_later_bp, url_prefix="/api")
# Home Route
@app.route("/")
def home():
    return {
        "success": True,
        "message": "Movie Recommendation Backend Running 🚀"
    }

# Test Database
@app.route("/test-db")
def test_db():
    return {
        "database": db.name,
        "status": "Connected Successfully"
    }

if __name__ == "__main__":
    app.run(debug=True)