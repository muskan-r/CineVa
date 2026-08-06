import pandas as pd

print("Loading movies_DB.csv...")

df = pd.read_csv("../data/movies_DB.csv")

print("Original shape:", df.shape)

columns_to_keep = [
    "movie_id",
    "title",
    "overview",
    "genres",
    "director",
    "release_date",
    "runtime",
    "popularity",
    "poster_url",
    "budget",
    "revenue",
    "tagline",
    "cast"
]

df = df[columns_to_keep]

df.to_csv("../data/movies_DB.csv", index=False)

print("Done!")
print("New shape:", df.shape)