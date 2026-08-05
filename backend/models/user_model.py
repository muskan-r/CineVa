from database.db import users
from bson import ObjectId


class UserModel:

    @staticmethod
    def create_user(user_data):

        # Default favorites list
        user_data["favorites"] = []

        result = users.insert_one(user_data)

        return str(result.inserted_id)

    @staticmethod
    def find_by_email(email):
        return users.find_one({"email": email})

    @staticmethod
    def find_by_id(user_id):
        return users.find_one({"_id": ObjectId(user_id)})

    @staticmethod
    def email_exists(email):
        return users.find_one({"email": email}) is not None

    # ----------------------------
    # Favorites
    # ----------------------------

    @staticmethod
    def add_favorite(user_id, movie_id):

        users.update_one(
            {"_id": ObjectId(user_id)},
            {
                "$addToSet": {
                    "favorites": movie_id
                }
            }
        )

    @staticmethod
    def remove_favorite(user_id, movie_id):

        users.update_one(
            {"_id": ObjectId(user_id)},
            {
                "$pull": {
                    "favorites": movie_id
                }
            }
        )

    @staticmethod
    def get_favorites(user_id):

        user = users.find_one(
            {"_id": ObjectId(user_id)}
        )

        return user.get("favorites", [])