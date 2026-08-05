from database.db import db
from bson import ObjectId

movies = db["movies"]


class MovieModel:

    @staticmethod
    def get_all_movies(limit=20):
        return list(movies.find().limit(limit))

    @staticmethod
    def get_movie_by_id(movie_id):
        return movies.find_one({"_id": ObjectId(movie_id)})

    @staticmethod
    def search_movies(query):
        return list(
            movies.find({
                "title": {
                    "$regex": query,
                    "$options": "i"
                }
            })
        )

    @staticmethod
    def get_movies_by_genre(genre):
        return list(
            movies.find({
                "genres": genre
            })
        )