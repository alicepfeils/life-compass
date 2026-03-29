import os
from functools import lru_cache
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    firebase_project_id: str = ""
    firebase_credentials_path: str = "./credentials/serviceAccountKey.json"
    firebase_url: str = ""
    allowed_origins: str = "http://localhost:5173,http://localhost:5174"

    class Config:
        env_file = os.path.join(os.path.dirname(__file__), "../../.env")
        extra = "ignore"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
