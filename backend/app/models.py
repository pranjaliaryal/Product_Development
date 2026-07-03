from sqlalchemy import Column, Integer, String, Text, TIMESTAMP, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base


class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    username = Column(String(50), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())


class Solution(Base):
    __tablename__ = "solutions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    icon = Column(String(10), nullable=False)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    details = Column(Text)
    created_at = Column(TIMESTAMP, server_default=func.now())
    projects = relationship("Project", back_populates="solution", cascade="all, delete-orphan")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    solution_id = Column(Integer, ForeignKey("solutions.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    client_name = Column(String(100))
    status = Column(String(30), default="completed")
    created_at = Column(TIMESTAMP, server_default=func.now())
    solution = relationship("Solution", back_populates="projects")


class Inquiry(Base):
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    phone = Column(String(30))
    company_name = Column(String(100))
    country = Column(String(60))
    job_title = Column(String(100))
    job_details = Column(Text, nullable=False)
    viewed = Column(Integer, default=0)
    submitted_at = Column(TIMESTAMP, server_default=func.now())
