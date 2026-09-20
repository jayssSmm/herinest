from fastapi import FastAPI
from backend.auth.sigin import router as auth_router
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
    app.include_router(auth_router)

    return app