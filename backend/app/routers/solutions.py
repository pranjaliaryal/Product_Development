from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Solution
from ..schemas import SolutionResponse, SolutionCreate, SolutionUpdate, SolutionWithProjects
from ..auth import get_current_admin

router = APIRouter(prefix="/api/solutions", tags=["solutions"])


# --- Public ---

@router.get("", response_model=List[SolutionResponse])
def get_solutions(db: Session = Depends(get_db)):
    return db.query(Solution).order_by(Solution.id).all()


@router.get("/{solution_id}", response_model=SolutionWithProjects)
def get_solution(solution_id: int, db: Session = Depends(get_db)):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solution not found")
    return solution


# --- Admin CRUD ---

@router.post("", response_model=SolutionResponse, status_code=201)
def create_solution(
    data: SolutionCreate,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    solution = Solution(**data.model_dump())
    db.add(solution)
    db.commit()
    db.refresh(solution)
    return solution


@router.put("/{solution_id}", response_model=SolutionResponse)
def update_solution(
    solution_id: int,
    data: SolutionUpdate,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solution not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(solution, key, value)
    db.commit()
    db.refresh(solution)
    return solution


@router.delete("/{solution_id}", status_code=204)
def delete_solution(
    solution_id: int,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solution not found")
    db.delete(solution)
    db.commit()
