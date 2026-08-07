import os
from huggingface_hub import hf_hub_download
from dotenv import load_dotenv

load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")

repo_id = "MuskanGulati/cineva-models"

files = [
    "movies.pkl",
    "movie_vectors.pkl",
    # "movies_DB.csv",
    "svd_model.pkl",
    "trainset.pkl"
]

os.makedirs("data", exist_ok=True)


for file in files:
    path = f"data/{file}"

    if not os.path.exists(path):
        print(f"Downloading {file}...")

        hf_hub_download(
            repo_id=repo_id,
            filename=file,
            repo_type="dataset",
            token=HF_TOKEN,
            local_dir="data"
        )

        print(f"{file} downloaded")

    else:
        print(f"{file} already exists")


print("All models ready!")