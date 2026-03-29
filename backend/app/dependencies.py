from fastapi import Header, HTTPException, status, Depends
from app.firebase import verify_id_token


async def get_current_user(authorization: str = Header(...)) -> dict:
    """
    Dependency that extracts and validates a Firebase ID token from the
    Authorization header (Bearer <token>).
    Returns the decoded token claims (uid, email, etc.).
    """
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authorization header format. Expected: Bearer <token>",
        )
    token = authorization.split(" ", 1)[1]
    try:
        decoded = verify_id_token(token)
        return decoded
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid or expired Firebase token: {exc}",
        )
