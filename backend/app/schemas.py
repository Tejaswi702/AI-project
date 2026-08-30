from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

# --- Base Models ---

class IndustryBase(BaseModel):
    name: str
    code: Optional[str] = None
    description: Optional[str] = None

class IndustrySchema(IndustryBase):
    id: int
    class Config:
        from_attributes = True


class ProcessBase(BaseModel):
    name: str
    description: Optional[str] = None

class ProcessSchema(ProcessBase):
    id: int
    industry_id: int
    class Config:
        from_attributes = True


class ActivityBase(BaseModel):
    name: str
    description: Optional[str] = None

class ActivitySchema(ActivityBase):
    id: int
    process_id: int
    class Config:
        from_attributes = True


class RoleBase(BaseModel):
    title: str
    esco_uri: Optional[str] = None
    description: Optional[str] = None

class RoleSchema(RoleBase):
    id: int
    industry_id: int
    class Config:
        from_attributes = True


class SkillBase(BaseModel):
    name: str
    esco_uri: Optional[str] = None
    skill_type: Optional[str] = "skill"
    description: Optional[str] = None

class SkillSchema(SkillBase):
    id: int
    class Config:
        from_attributes = True


class AIImpactSchema(BaseModel):
    id: int
    role_skill_id: int
    impact_category: str
    future_skill_name: str
    future_skill_description: Optional[str] = None
    reskilling_priority: str
    reasoning_explanation: str
    evidence_sources: Optional[str] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# --- Dynamic Chain & Intelligence Schemas ---

class IntelligenceChainItem(BaseModel):
    id: int
    industry_name: str
    process_name: str
    activity_name: str
    role_title: str
    current_skill_name: str
    skill_esco_uri: Optional[str] = None
    impact_category: str
    future_skill_name: str
    future_skill_description: Optional[str] = None
    reskilling_priority: str
    reasoning_explanation: str
    evidence_sources: Optional[str] = None

    class Config:
        from_attributes = True


class SurpriseRecordRequest(BaseModel):
    industry_name: str = Field(..., example="Banking & Financial Services")
    process_name: str = Field(..., example="Credit Assessment")
    activity_name: str = Field(..., example="Evaluate customer creditworthiness")
    role_title: str = Field(..., example="Credit Analyst")
    current_skill_name: str = Field(..., example="Analyse loans")


class ExecutiveSummaryResponse(BaseModel):
    total_industries: int
    total_processes: int
    total_roles: int
    total_skills_analyzed: int
    top_future_skills: List[dict]
    declining_skills: List[dict]
    highest_reskilling_roles: List[dict]
    executive_rationales: dict
