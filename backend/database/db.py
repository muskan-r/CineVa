from pymongo import MongoClient
from config import Config

client = MongoClient(Config.MONGO_URI)

db = client["movie_recommendation"]

users = db["users"]
favorites = db["favorites"]
watchlist = db["watchlist"]