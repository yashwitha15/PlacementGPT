from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Answer(BaseModel):
    answer: str

@app.get("/")
def home():
    return {"message": "PlacementGPT Backend Running"}

@app.get("/question")
def question():
    return {"question": "Tell me about yourself."}

@app.post("/evaluate")
def evaluate(data: Answer):
    return {
        "score": 8,
        "feedback": f"Good answer. You said: {data.answer}"
    }