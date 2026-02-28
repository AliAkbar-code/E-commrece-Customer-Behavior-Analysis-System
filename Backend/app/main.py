from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import upload, mapping, analysis , ml

app = FastAPI(
    title="E-commerce Customer Behaviour Analysis System",
    version="1.0.0"
)

# ✅ CORS CONFIG (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router, prefix="/api/upload", tags=["Upload"])
app.include_router(mapping.router, prefix="/api/mapping", tags=["Mapping"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])
app.include_router(ml.router, prefix="/api/ml", tags=["ML"])

@app.get("/")
def root():
    return {"status": "Backend running 🚀"}
