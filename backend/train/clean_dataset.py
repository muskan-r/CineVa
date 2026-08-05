import pandas as pd

print("Loading merged dataset...")

movies = pd.read_csv("../data/merged_movies.csv")

print("Before cleaning:", movies.shape)

# -----------------------------
# Remove duplicate movies
# -----------------------------
movies.drop_duplicates(subset="movieId", inplace=True)

# -----------------------------
# Fill missing values
# -----------------------------
movies["overview"] = movies["overview"].fillna("")
movies["genres"] = movies["genres"].fillna("")
movies["keywords"] = movies["keywords"].fillna("")
movies["cast"] = movies["cast"].fillna("")
movies["director"] = movies["director"].fillna("")
movies["tagline"] = movies["tagline"].fillna("")

# -----------------------------
# Keep only useful columns
# -----------------------------
movies = movies[
    [
        "movieId",
        "tmdbId",
        "title",
        "genres",
        "overview",
        "keywords",
        "cast",
        "director",
        "poster_url",
        "release_date",
        "popularity"
    ]
]

# -----------------------------
# Save cleaned dataset
# -----------------------------
movies.to_csv("../data/clean_movies.csv", index=False)

print("After cleaning:", movies.shape)

print("\nColumns:")
print(movies.columns)