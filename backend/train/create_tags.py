import pandas as pd
import ast

print("Loading cleaned dataset...")

# Load dataset
movies = pd.read_csv("../data/clean_movies.csv")


# ---------------------------------
# Handle missing values
# ---------------------------------

movies["overview"] = movies["overview"].fillna("")
movies["genres"] = movies["genres"].fillna("")
movies["keywords"] = movies["keywords"].fillna("")
movies["cast"] = movies["cast"].fillna("")
movies["director"] = movies["director"].fillna("")


# ---------------------------------
# Convert string list to Python list
# ---------------------------------

def convert(text):

    if pd.isna(text):
        return ""

    text = str(text)

    # MovieLens format
    if "|" in text:
        return text.replace("|", " ")

    # TMDb list format
    try:
        data = ast.literal_eval(text)

        if isinstance(data, list):
            return " ".join(data)

        return text

    except:
        return text



movies["genres"] = movies["genres"].apply(convert)
movies["keywords"] = movies["keywords"].apply(convert)



# ---------------------------------
# Extract actor names
# ---------------------------------

def get_cast(text):

    try:

        actors = ast.literal_eval(text)

        names = []

        for actor in actors[:5]:
            if isinstance(actor, dict):
                names.append(actor.get("name", ""))

        return " ".join(names)

    except:

        # If already cleaned text
        return str(text).replace("|", " ")



movies["cast"] = movies["cast"].apply(get_cast)



# ---------------------------------
# Clean director
# ---------------------------------

movies["director"] = movies["director"].astype(str)


# Add director label
movies["director"] = movies["director"].apply(
    lambda x: " ".join(
        ["director_" + name for name in x.split()]
    )
)



# ---------------------------------
# Create Tags
# ---------------------------------

movies["tags"] = (
    movies["genres"] + " " +
    movies["overview"] + " " +
    movies["keywords"] + " " +
    movies["cast"] + " " +
    movies["director"]
)



# Lowercase text

movies["tags"] = movies["tags"].str.lower()



# Remove duplicate words

def remove_duplicates(text):
    words = text.split()
    result = []

    for word in words:
        if word not in result:
            result.append(word)

    return " ".join(result)


movies["tags"] = movies["tags"].apply(remove_duplicates)

# ---------------------------------
# Keep required columns
# ---------------------------------

movies = movies[
    [
        "movieId",
        "tmdbId",
        "title",
        "poster_url",
        "release_date",
        "popularity",
        "tags"
    ]
]



# ---------------------------------
# Save final dataset
# ---------------------------------

movies.to_csv(
    "../data/tagged_movies.csv",
    index=False
)


print("\nTagged dataset created successfully!")

print("\nDataset shape:")
print(movies.shape)


print("\nSample Tags:")
print(movies.loc[0, "tags"])