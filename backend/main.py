from typing import Union
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from io import BytesIO

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/")
def read_root():
    return {"message": "hello World"}


@app.post("/api/excelUpload")
async def upload_excel(file: UploadFile = File(...)):
    df = pd.read_excel(BytesIO(file.file))

    df["time"] = pd.to_datetime(df["time"])
    df["time"] = df["time"].astype(str)

    

    return df[["time", "RG_A"]].to_dict(orient="records")