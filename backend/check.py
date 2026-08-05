import pandas as pd

df = pd.read_csv("data/movies_DB.csv")

print(df.columns)
print(df.head())
print(df.shape)