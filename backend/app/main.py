from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import contact, auth, admin, solutions, projects

app = FastAPI(title="PraSouls API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact.router)
app.include_router(auth.router)
app.include_router(admin.router)
app.include_router(solutions.router)
app.include_router(projects.router)


@app.get("/")
def root():
    return {"message": "PraSouls API is running"}
