from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Inquiry
from ..schemas import InquiryResponse
from ..auth import get_current_admin

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/inquiries", response_model=List[InquiryResponse])
def get_inquiries(admin: str = Depends(get_current_admin), db: Session = Depends(get_db)):
    return db.query(Inquiry).order_by(Inquiry.submitted_at.desc()).all()


@router.patch("/inquiries/{inquiry_id}/viewed", response_model=InquiryResponse)
def mark_viewed(
    inquiry_id: int,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    inquiry.viewed = True
    db.commit()
    db.refresh(inquiry)
    return inquiry


@router.delete("/inquiries/{inquiry_id}", status_code=204)
def delete_inquiry(
    inquiry_id: int,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    db.delete(inquiry)
    db.commit()
