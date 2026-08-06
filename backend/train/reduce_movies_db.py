import pandas as pd
import pickle

print("Loading files...")

# Load movies used by recommendation system
movies = pickle.load(open("../data/movies.pkl", "rb"))

# Load original TMDB dataset
movies_db = pd.read_csv("../data/movies_DB.csv")

print("Original shape:", movies_db.shape)

# Keep only movies present in recommendation system
movie_ids = set(movies["tmdbId"].dropna().astype(int))

movies_db = movies_db[
    movies_db["movie_id"].isin(movie_ids)
]

print("Filtered shape:", movies_db.shape)

# Save back
movies_db.to_csv("../data/movies_DB.csv", index=False)

print("Done!")