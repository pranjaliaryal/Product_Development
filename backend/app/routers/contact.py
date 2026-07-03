from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Inquiry
from ..schemas import ContactRequest, ContactResponse

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("", response_model=ContactResponse)
def submit_contact(data: ContactRequest, db: Session = Depends(get_db)):
    inquiry = Inquiry(
        name=data.name,
        email=data.email,
        phone=data.phone,
        company_name=data.company_name,
        country=data.country,
        job_title=data.job_title,
        job_details=data.job_details,
    )
    db.add(inquiry)
    db.commit()
    return ContactResponse(message="Your inquiry has been submitted successfully!")
