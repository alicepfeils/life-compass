import os
import firebase_admin
from firebase_admin import credentials, db, auth as firebase_auth
from app.config import get_settings

_app: firebase_admin.App | None = None


def init_firebase() -> None:
    """Initialise Firebase Admin SDK once at startup."""
    global _app
    if _app is not None:
        return

    settings = get_settings()
    cred_path = settings.firebase_credentials_path

    if os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        _app = firebase_admin.initialize_app(cred, {
            'databaseURL': settings.firebase_url
        })
    else:
        # Fall back to Application Default Credentials (useful for Cloud Run / CI)
        _app = firebase_admin.initialize_app(None, {
            'databaseURL': settings.firebase_url
        })


def get_db_reference(path: str = "/"):
    return db.reference(path)




def verify_id_token(token: str) -> dict:
    """Verify a Firebase ID token and return the decoded claims."""
    return firebase_auth.verify_id_token(token)
