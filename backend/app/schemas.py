from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List


# --- Solutions ---

class SolutionCreate(BaseModel):
    icon: str
    title: str
    description: str
    details: Optional[str] = None


class SolutionUpdate(BaseModel):
    icon: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    details: Optional[str] = None


class SolutionResponse(BaseModel):
    id: int
    icon: str
    title: str
    description: str
    details: Optional[str]

    class Config:
        from_attributes = True


# --- Projects ---

class ProjectCreate(BaseModel):
    solution_id: int
    title: str
    description: str
    client_name: Optional[str] = None
    status: str = "completed"


class ProjectUpdate(BaseModel):
    solution_id: Optional[int] = None
    title: Optional[str] = None
    description: Optional[str] = None
    client_name: Optional[str] = None
    status: Optional[str] = None


class ProjectResponse(BaseModel):
    id: int
    solution_id: int
    title: str
    description: str
    client_name: Optional[str]
    status: str

    class Config:
        from_attributes = True


class SolutionWithProjects(BaseModel):
    id: int
    icon: str
    title: str
    description: str
    details: Optional[str]
    projects: List[ProjectResponse]

    class Config:
        from_attributes = True


# --- Contact ---

class ContactRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company_name: Optional[str] = None
    country: Optional[str] = None
    job_title: Optional[str] = None
    job_details: str


class ContactResponse(BaseModel):
    message: str


# --- Auth ---

class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# --- Inquiries ---

class InquiryResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str]
    company_name: Optional[str]
    country: Optional[str]
    job_title: Optional[str]
    job_details: str
    viewed: bool
    submitted_at: datetime

    class Config:
        from_attributes = True
