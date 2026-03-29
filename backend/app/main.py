from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.config import get_settings
from app.firebase import init_firebase
from app.routes import router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    init_firebase()
    yield
    # Shutdown — nothing to clean up


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="Life Planner API",
        description="FastAPI backend for the Life Planner & Self-Development App",
        version="0.1.0",
        lifespan=lifespan,
    )

    origins = ["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174"]
    print(f"CORS Allowed Origins: {origins}")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.middleware("http")
    async def log_requests(request: Request, call_next):
        print(f"Incoming Request: {request.method} {request.url}")
        try:
            response = await call_next(request)
            print(f"Response: {response.status_code}")
            return response
        except Exception as exc:
            import traceback
            traceback.print_exc()
            raise exc

    app.include_router(router)

    @app.exception_handler(Exception)
    async def global_exception_handler(request: Request, exc: Exception):
        import traceback
        traceback.print_exc()
        content = {"detail": str(exc), "type": type(exc).__name__}
        response = JSONResponse(status_code=500, content=content)
        # Manually add CORS headers to ensure the browser sees the 500
        origin = request.headers.get("origin")
        if origin in origins:
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Access-Control-Allow-Credentials"] = "true"
        return response


    @app.get("/health", tags=["Meta"])
    async def health():
        return {"status": "ok"}

    return app


app = create_app()
