
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="HORIZOR API",
    description="Agentic Codebase Intelligence Twin",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Welcome to HORIZOR"}

@app.get("/api/hello")
def hello():
    return {"message": "Hello from HORIZOR backend"}
