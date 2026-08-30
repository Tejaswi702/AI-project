import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

load_dotenv()

# PostgreSQL Connection String (defaulting to standard local PostgreSQL)
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:postgres@localhost:5432/future_skills_db"
)

# Engine configuration with sqlite fallback if PostgreSQL service is unavailable locally
try:
    engine = create_engine(DATABASE_URL, pool_pre_ping=True)
    # Test connection
    with engine.connect() as conn:
        pass
except Exception:
    # Safe fallback to local persistent SQLite file inside backend directory
    # so the app never crashes if PostgreSQL service isn't started yet
    LOCAL_DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "skills_intelligence.db")
    FALLBACK_URL = f"sqlite:///{os.path.abspath(LOCAL_DB_PATH)}"
    engine = create_engine(FALLBACK_URL, connect_args={"check_same_thread": False})
    DATABASE_URL = FALLBACK_URL

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    """FastAPI Dependency for database sessions."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
