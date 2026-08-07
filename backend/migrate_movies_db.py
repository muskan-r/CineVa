"""
migrate_movies_db.py

Run this ONCE, on your own machine (not on Render), to move the contents of
data/movies_DB.csv into MongoDB. After this succeeds, you no longer need to
upload movies_DB.csv to Render at all — the Flask app will read this data
from MongoDB instead of loading the whole CSV into memory.

"""

import pandas as pd
import ast
from database.db import db

CHUNK_SIZE = 2000

def parse_field(value, default):
    if pd.isna(value):
        return default
    try:
        return ast.literal_eval(value)
    except Exception:
        return default


def migrate():
    collection = db["movies_details"]

    # Wipe any old data from a previous run, so re-running this script is safe
    collection.delete_many({})

    total_inserted = 0

    for chunk in pd.read_csv("data/movies_DB.csv", chunksize=CHUNK_SIZE):

        docs = []

        for _, row in chunk.iterrows():

            docs.append({
                "movie_id": int(row["movie_id"]),
                "title": row.get("title"),
                "overview": row.get("overview"),
                "genres": parse_field(row.get("genres"), []),
                "director": row.get("director"),
                "cast": parse_field(row.get("cast"), []),
                "poster_url": row.get("poster_url"),
                "poster_urls": parse_field(row.get("poster_urls"), []),
                "release_date": row.get("release_date"),
                "runtime": None if pd.isna(row.get("runtime")) else int(row["runtime"]),
                "budget": None if pd.isna(row.get("budget")) else int(row["budget"]),
                "revenue": None if pd.isna(row.get("revenue")) else int(row["revenue"]),
                "tagline": None if pd.isna(row.get("tagline")) else row["tagline"],
                "review_texts": parse_field(row.get("review_texts"), []),
                "video_keys": parse_field(row.get("video_keys"), []),
                "external_ids": parse_field(row.get("external_ids"), {}),
                "certification": None if pd.isna(row.get("certification")) else row["certification"],
                "popularity": float(row.get("popularity", 0) or 0),
            })

        if docs:
            collection.insert_many(docs)
            total_inserted += len(docs)
            print(f"Inserted {total_inserted} documents so far...")

    # Indexes make lookups by movie_id and genre filtering fast
    collection.create_index("movie_id")
    collection.create_index("genres")

    print(f"Migration complete. {total_inserted} documents inserted into 'movies_details'.")


if __name__ == "__main__":
    migrate()