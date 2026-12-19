from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import APP_NAME, VERSION, API_PREFIX
from app.models.loader import model_container
from app.api.routes import router

@asynccontextmanager
async def lifespan(app: FastAPI):
    model_container.load_all()
    yield

app = FastAPI(
    title=APP_NAME,
    version=VERSION,
    description="Python Medical AI Inference Service for Brain MRI Diagnosis and Stroke Risk Assessment",
    lifespan=lifespan
)

# Enable CORS for internal Node backend proxying
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix=API_PREFIX)
app.include_router(router)  # Direct endpoint aliases for convenience

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=False)
