import pickle
import pandas as pd

from sklearn.feature_extraction.text import CountVectorizer

print("Loading tagged dataset...")

movies = pd.read_csv("../data/tagged_movies.csv")

print("Creating CountVectorizer...")

vectorizer = CountVectorizer(
    max_features=5000,
    stop_words="english"
)

movie_vectors = vectorizer.fit_transform(movies["tags"])

print("Saving files...")

with open("../data/movies.pkl", "wb") as f:
    pickle.dump(movies, f)

with open("../data/vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

with open("../data/movie_vectors.pkl", "wb") as f:
    pickle.dump(movie_vectors, f)

print("\nTraining Completed Successfully!")

print("\nMovies:", movies.shape)
print("Vector Shape:", movie_vectors.shape)
print("Vocabulary Size:", len(vectorizer.vocabulary_))