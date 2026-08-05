import pandas as pd
import joblib

from surprise import Dataset
from surprise import Reader
from surprise import SVD

print("Loading ratings dataset...")

# Load only first 3 million ratings
ratings = pd.read_csv(
    "../data/ratings.csv",
    usecols=["userId", "movieId", "rating"],
    nrows=3000000
)

# Shuffle ratings
ratings = ratings.sample(frac=1, random_state=42).reset_index(drop=True)

print("Ratings Shape:", ratings.shape)

# Create Surprise dataset
reader = Reader(rating_scale=(0.5, 5.0))

data = Dataset.load_from_df(
    ratings[["userId", "movieId", "rating"]],
    reader
)

print("Building training set...")

trainset = data.build_full_trainset()

print("Training SVD model...")

model = SVD(
    n_factors=50,
    n_epochs=10,
    lr_all=0.005,
    reg_all=0.02,
    random_state=42
)

model.fit(trainset)

print("Saving model...")

joblib.dump(
    model,
    "../data/svd_model.pkl",
    compress=3
)

joblib.dump(
    trainset,
    "../data/trainset.pkl",
    compress=3
)

print("\nSVD Training Completed Successfully!")
print("Users :", trainset.n_users)
print("Movies:", trainset.n_items)
print("Ratings:", trainset.n_ratings)