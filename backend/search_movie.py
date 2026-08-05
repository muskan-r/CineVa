import pandas as pd

movies = pd.read_csv("data/movies_DB.csv")

search = movies[movies["title"].str.contains("3 Idiots", case=False, na=False)]
search = movies[movies["title"].str.contains("Dangal", case=False, na=False)]
search = movies[movies["title"].str.contains("PK", case=False, na=False)]
print(search[["movie_id", "title", "release_date"]])