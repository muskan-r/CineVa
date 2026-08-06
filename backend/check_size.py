import os

files = [
    "data/movies.pkl",
    "data/movie_vectors.pkl",
    "data/movies_DB.csv",
    "data/svd_model.pkl",
    "data/trainset.pkl"
]

for file in files:
    size = os.path.getsize(file) / (1024*1024)
    print(file, round(size,2), "MB")