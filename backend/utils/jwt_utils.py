import jwt
import datetime

from config import Config


def generate_token(user_id):
    payload = {
        "user_id": str(user_id),
        "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)
    }

    return jwt.encode(
        payload,
        Config.JWT_SECRET,
        algorithm="HS256"
    )


def verify_token(token):
    try:
        payload = jwt.decode(
            token,
            Config.JWT_SECRET,
            algorithms=["HS256"]
        )
        return payload

    except:
        return None