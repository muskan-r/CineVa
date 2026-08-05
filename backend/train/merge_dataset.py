import pandas as pd

print("Loading datasets...")

# Load datasets
movies_db = pd.read_csv("../data/movies_DB.csv")
movies = pd.read_csv("../data/movies.csv")
links = pd.read_csv("../data/links.csv")

print("Datasets loaded successfully!\n")

# -------------------------------
# Keep only required columns
# -------------------------------

movies_db = movies_db[
    [
        "movie_id",
        "overview",
        "poster_url",
        "release_date",
        "director",
        "cast",
        "keywords",
        "popularity",
        "runtime",
        "tagline",
        "budget",
        "revenue",
        "certification"
    ]
]

# -------------------------------
# Rename columns
# -------------------------------

movies_db = movies_db.rename(columns={
    "movie_id": "tmdbId"
})

# -------------------------------
# Convert IDs to numeric
# -------------------------------

links["tmdbId"] = pd.to_numeric(links["tmdbId"], errors="coerce")
movies_db["tmdbId"] = pd.to_numeric(movies_db["tmdbId"], errors="coerce")

# -------------------------------
# Remove rows having no TMDb id
# -------------------------------

links = links.dropna(subset=["tmdbId"])

# -------------------------------
# Convert to integer
# -------------------------------

links["tmdbId"] = links["tmdbId"].astype(int)
movies_db["tmdbId"] = movies_db["tmdbId"].astype(int)

# -------------------------------
# Merge MovieLens + Links
# -------------------------------

merged = pd.merge(
    movies,
    links,
    on="movieId",
    how="inner"
)

# -------------------------------
# Merge with TMDb dataset
# -------------------------------

merged = pd.merge(
    merged,
    movies_db,
    on="tmdbId",
    how="inner"
)

# -------------------------------
# Remove duplicate movies
# -------------------------------

merged = merged.drop_duplicates(subset="movieId")

# -------------------------------
# Save merged dataset
# -------------------------------

merged.to_csv("../data/merged_movies.csv", index=False)

print("\nMerged Successfully!")
print("Shape :", merged.shape)
print("\nColumns:\n")
print(merged.columns)