from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db import Base

class Industry(Base):
    __tablename__ = "industries"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, unique=True, index=True)
    code = Column(String(50), nullable=True)
    description = Column(Text, nullable=True)

    processes = relationship("Process", back_populates="industry", cascade="all, delete-orphan")
    roles = relationship("Role", back_populates="industry", cascade="all, delete-orphan")


class Process(Base):
    __tablename__ = "processes"

    id = Column(Integer, primary_key=True, index=True)
    industry_id = Column(Integer, ForeignKey("industries.id", ondelete="CASCADE"), nullable=False)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)

    industry = relationship("Industry", back_populates="processes")
    activities = relationship("Activity", back_populates="process", cascade="all, delete-orphan")


class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    process_id = Column(Integer, ForeignKey("processes.id", ondelete="CASCADE"), nullable=False)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)

    process = relationship("Process", back_populates="activities")
    role_activities = relationship("RoleActivity", back_populates="activity", cascade="all, delete-orphan")
    role_skills = relationship("RoleSkill", back_populates="activity")


class Role(Base):
    __tablename__ = "roles"

    id = Column(Integer, primary_key=True, index=True)
    industry_id = Column(Integer, ForeignKey("industries.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False, index=True)
    esco_uri = Column(String(512), nullable=True)
    description = Column(Text, nullable=True)

    industry = relationship("Industry", back_populates="roles")
    role_activities = relationship("RoleActivity", back_populates="role", cascade="all, delete-orphan")
    role_skills = relationship("RoleSkill", back_populates="role", cascade="all, delete-orphan")


class RoleActivity(Base):
    __tablename__ = "role_activities"

    id = Column(Integer, primary_key=True, index=True)
    role_id = Column(Integer, ForeignKey("roles.id", ondelete="CASCADE"), nullable=False)
    activity_id = Column(Integer, ForeignKey("activities.id", ondelete="CASCADE"), nullable=False)

    role = relationship("Role", back_populates="role_activities")
    activity = relationship("Activity", back_populates="role_activities")


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    esco_uri = Column(String(512), nullable=True, unique=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    skill_type = Column(String(50), default="skill")  # 'skill' or 'knowledge'
    description = Column(Text, nullable=True)

    role_skills = relationship("RoleSkill", back_populates="skill", cascade="all, delete-orphan")


class RoleSkill(Base):
    __tablename__ = "role_skills"

    id = Column(Integer, primary_key=True, index=True)
    role_id = Column(Integer, ForeignKey("roles.id", ondelete="CASCADE"), nullable=False)
    skill_id = Column(Integer, ForeignKey("skills.id", ondelete="CASCADE"), nullable=False)
    activity_id = Column(Integer, ForeignKey("activities.id", ondelete="SET NULL"), nullable=True)

    role = relationship("Role", back_populates="role_skills")
    skill = relationship("Skill", back_populates="role_skills")
    activity = relationship("Activity", back_populates="role_skills")
    ai_impact = relationship("AIImpactAnalysis", back_populates="role_skill", uselist=False, cascade="all, delete-orphan")


class AIImpactAnalysis(Base):
    __tablename__ = "ai_impact_analysis"

    id = Column(Integer, primary_key=True, index=True)
    role_skill_id = Column(Integer, ForeignKey("role_skills.id", ondelete="CASCADE"), nullable=False, unique=True)
    
    # Standard Categories: Emerging, Increasing, AI-Augmented, Changing, Declining, Enduring Human Capability
    impact_category = Column(String(100), nullable=False)
    future_skill_name = Column(String(255), nullable=False)
    future_skill_description = Column(Text, nullable=True)
    reskilling_priority = Column(String(50), default="Medium")  # High, Medium, Low
    reasoning_explanation = Column(Text, nullable=False)
    evidence_sources = Column(Text, nullable=True)  # Source citations
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    role_skill = relationship("RoleSkill", back_populates="ai_impact")


class ResearchSource(Base):
    __tablename__ = "research_sources"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    source_type = Column(String(100), default="ESCO API")
    url = Column(String(512), nullable=True)
    citation_data = Column(Text, nullable=True)
