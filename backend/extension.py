import os
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

from dotenv import load_dotenv
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

load_dotenv()

raw = os.getenv("DATABASE_URL")
if not raw:
    raise RuntimeError("DATABASE_URL is not set")


def normalize_async_dsn(url: str) -> str:
    parts = urlsplit(url)
    scheme = parts.scheme
    if scheme in ("postgres", "postgresql"):
        scheme = "postgresql+asyncpg"

    drop = {"channel_binding", "sslmode", "ssl"}
    q = [(k, v) for k, v in parse_qsl(parts.query) if k not in drop]
    q.append(("ssl", "require"))

    return urlunsplit((scheme, parts.netloc, parts.path, urlencode(q), parts.fragment))


DATABASE_URL = normalize_async_dsn(raw)

engine = create_async_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=0,
    connect_args={"statement_cache_size": 0},
)

SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def get_db():
    async with SessionLocal() as session:
        yield session