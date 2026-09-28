from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.auth.sigin import router as auth_router
from backend.auth.login import router as login_router
from backend.routes.ping import router as ping_router

from contextlib import asynccontextmanager
from backend.extension import engine
from backend.models.base import Base
from backend.redis.redis import redis_client

def create_app() -> FastAPI:

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        yield
        await redis_client.aclose()
        await engine.dispose()

    app = FastAPI(lifespan=lifespan)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",   # Vite dev
            "https://herinest.vercel.app",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(auth_router)
    app.include_router(ping_router)
    app.include_router(login_router)

    return app