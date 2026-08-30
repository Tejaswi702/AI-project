import sys
import os
import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

# Add parent directory to sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.db import engine, Base
from app.routes import router
from seed import seed_database

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Ensure database tables are created and initial Banking data is seeded
    print("[FastAPI] Initializing Database & Seeding Intelligence...")
    Base.metadata.create_all(bind=engine)
    asyncio.create_task(seed_database())
    yield
    # Shutdown
    print("[FastAPI] Shutting down Backend Service.")

app = FastAPI(
    title="AI Future Skills Intelligence Engine API",
    description="Backend API calculating workforce skill impacts, future skills, and explainability for Assignment 5.",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

@app.get("/")
def root():
    return {
        "status": "online",
        "service": "AI Future Skills Intelligence Engine API",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
