from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Project, Solution
from ..schemas import ProjectResponse, ProjectCreate, ProjectUpdate
from ..auth import get_current_admin

router = APIRouter(prefix="/api/projects", tags=["projects"])


# --- Public ---

@router.get("/by-solution/{solution_id}", response_model=List[ProjectResponse])
def get_projects_by_solution(solution_id: int, db: Session = Depends(get_db)):
    return db.query(Project).filter(Project.solution_id == solution_id).order_by(Project.id).all()


# --- Admin CRUD ---

@router.get("", response_model=List[ProjectResponse])
def get_all_projects(
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    return db.query(Project).order_by(Project.id).all()


@router.post("", response_model=ProjectResponse, status_code=201)
def create_project(
    data: ProjectCreate,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    solution = db.query(Solution).filter(Solution.id == data.solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solution category not found")
    project = Project(**data.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.put("/{project_id}", response_model=ProjectResponse)
def update_project(
    project_id: int,
    data: ProjectUpdate,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    updates = data.model_dump(exclude_unset=True)
    if "solution_id" in updates:
        solution = db.query(Solution).filter(Solution.id == updates["solution_id"]).first()
        if not solution:
            raise HTTPException(status_code=404, detail="Solution category not found")
    for key, value in updates.items():
        setattr(project, key, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
def delete_project(
    project_id: int,
    admin: str = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
