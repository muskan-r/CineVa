from database.db import db


watch_later_collection = db["watch_later"]


class WatchLaterModel:

    @staticmethod
    def add_movie(data):
        return watch_later_collection.insert_one(data)

    @staticmethod
    def get_user_movies(user_id):
        return list(
            watch_later_collection.find(
                {"userId": user_id},
                {"_id": 0}
            )
        )

    @staticmethod
    def movie_exists(user_id, movie_id):
        return watch_later_collection.find_one(
            {
                "userId": user_id,
                "movieId": movie_id
            }
        )

    @staticmethod
    def remove_movie(user_id, movie_id):
        return watch_later_collection.delete_one(
            {
                "userId": user_id,
                "movieId": movie_id
            }
        )