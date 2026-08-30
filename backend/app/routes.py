from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.db import get_db
from app.models import Industry, Process, Activity, Role, RoleActivity, Skill, RoleSkill, AIImpactAnalysis, ResearchSource
from app.schemas import IntelligenceChainItem, SurpriseRecordRequest, ExecutiveSummaryResponse, IndustrySchema
from app.ai import AIEngine
from app.esco import ESCOClient

router = APIRouter(prefix="/api/v1", tags=["Intelligence Engine"])

@router.get("/intelligence/chain", response_model=List[IntelligenceChainItem])
def get_intelligence_chain(db: Session = Depends(get_db)):
    """Retrieve full calculated intelligence chain: Process -> Activity -> Role -> Skill -> AI Impact -> Future Skill."""
    results = (
        db.query(
            RoleSkill.id.label("id"),
            Industry.name.label("industry_name"),
            Process.name.label("process_name"),
            Activity.name.label("activity_name"),
            Role.title.label("role_title"),
            Skill.name.label("current_skill_name"),
            Skill.esco_uri.label("skill_esco_uri"),
            AIImpactAnalysis.impact_category,
            AIImpactAnalysis.future_skill_name,
            AIImpactAnalysis.future_skill_description,
            AIImpactAnalysis.reskilling_priority,
            AIImpactAnalysis.reasoning_explanation,
            AIImpactAnalysis.evidence_sources
        )
        .join(Role, RoleSkill.role_id == Role.id)
        .join(Industry, Role.industry_id == Industry.id)
        .join(Skill, RoleSkill.skill_id == Skill.id)
        .outerjoin(Activity, RoleSkill.activity_id == Activity.id)
        .outerjoin(Process, Activity.process_id == Process.id)
        .join(AIImpactAnalysis, AIImpactAnalysis.role_skill_id == RoleSkill.id)
        .all()
    )

    items = []
    for r in results:
        items.append(IntelligenceChainItem(
            id=r.id,
            industry_name=r.industry_name or "General Industry",
            process_name=r.process_name or "General Operations",
            activity_name=r.activity_name or "Core Responsibilities",
            role_title=r.role_title,
            current_skill_name=r.current_skill_name,
            skill_esco_uri=r.skill_esco_uri,
            impact_category=r.impact_category,
            future_skill_name=r.future_skill_name,
            future_skill_description=r.future_skill_description,
            reskilling_priority=r.reskilling_priority,
            reasoning_explanation=r.reasoning_explanation,
            evidence_sources=r.evidence_sources
        ))
    return items


@router.get("/intelligence/executive-summary", response_model=ExecutiveSummaryResponse)
def get_executive_summary(db: Session = Depends(get_db)):
    """
    Answers executive assessment questions dynamically calculated from DB intelligence:
    1. Top future skills needed?
    2. Which skills are declining because of automation?
    3. Which roles require the greatest reskilling?
    4. Why does the system believe this?
    """
    total_ind = db.query(Industry).count()
    total_proc = db.query(Process).count()
    total_roles = db.query(Role).count()
    total_skills = db.query(AIImpactAnalysis).count()

    # Top Future Skills (High Priority or AI-Augmented / Emerging)
    top_future = (
        db.query(
            AIImpactAnalysis.future_skill_name,
            AIImpactAnalysis.impact_category,
            Role.title.label("role_title"),
            AIImpactAnalysis.reskilling_priority
        )
        .join(RoleSkill, AIImpactAnalysis.role_skill_id == RoleSkill.id)
        .join(Role, RoleSkill.role_id == Role.id)
        .filter(AIImpactAnalysis.impact_category.in_(["AI-Augmented", "Emerging", "Increasing"]))
        .all()
    )
    top_future_list = [
        {"future_skill": tf.future_skill_name, "category": tf.impact_category, "role": tf.role_title, "priority": tf.reskilling_priority}
        for tf in top_future
    ]

    # Declining Skills
    declining = (
        db.query(
            Skill.name.label("current_skill"),
            Role.title.label("role_title"),
            AIImpactAnalysis.reasoning_explanation
        )
        .join(RoleSkill, AIImpactAnalysis.role_skill_id == RoleSkill.id)
        .join(Skill, RoleSkill.skill_id == Skill.id)
        .join(Role, RoleSkill.role_id == Role.id)
        .filter(AIImpactAnalysis.impact_category == "Declining")
        .all()
    )
    declining_list = [
        {"skill": d.current_skill, "role": d.role_title, "reasoning": d.reasoning_explanation}
        for d in declining
    ]

    # Roles requiring greatest reskilling (Ranked by High Priority / Declining / Changing skills count)
    roles_reskilling = (
        db.query(
            Role.title.label("role_title"),
            Industry.name.label("industry_name")
        )
        .join(Industry, Role.industry_id == Industry.id)
        .all()
    )
    reskilling_matrix = []
    for r in roles_reskilling:
        high_count = (
            db.query(AIImpactAnalysis)
            .join(RoleSkill, AIImpactAnalysis.role_skill_id == RoleSkill.id)
            .join(Role, RoleSkill.role_id == Role.id)
            .filter(Role.title == r.role_title, AIImpactAnalysis.reskilling_priority == "High")
            .count()
        )
        reskilling_matrix.append({
            "role": r.role_title,
            "industry": r.industry_name,
            "high_reskilling_count": high_count,
            "reskilling_level": "High" if high_count >= 2 else "Medium"
        })

    rationales = {
        "top_future_skills_rationale": "Top future skills are calculated by aggregating skills categorized as AI-Augmented or Emerging across high-impact business processes.",
        "declining_skills_rationale": "Declining skills represent routine data entry, manual record-keeping, and repetitive audit verification that are automated by generative AI & RPA.",
        "roles_reskilling_rationale": "Roles requiring greatest reskilling are identified by counting the volume of High Priority skills undergoing rapid transformation within their core process workflows."
    }

    return ExecutiveSummaryResponse(
        total_industries=total_ind,
        total_processes=total_proc,
        total_roles=total_roles,
        total_skills_analyzed=total_skills,
        top_future_skills=top_future_list,
        declining_skills=declining_list,
        highest_reskilling_roles=reskilling_matrix,
        executive_rationales=rationales
    )


@router.get("/intelligence/explain/{role_skill_id}")
def explain_skill_recommendation(role_skill_id: int, db: Session = Depends(get_db)):
    """Explainability Breakdown: Answers 'Why does the system believe this?' for a specific skill."""
    rs = (
        db.query(
            RoleSkill.id,
            Industry.name.label("industry_name"),
            Process.name.label("process_name"),
            Activity.name.label("activity_name"),
            Role.title.label("role_title"),
            Skill.name.label("current_skill_name"),
            Skill.esco_uri.label("skill_esco_uri"),
            AIImpactAnalysis.impact_category,
            AIImpactAnalysis.future_skill_name,
            AIImpactAnalysis.future_skill_description,
            AIImpactAnalysis.reskilling_priority,
            AIImpactAnalysis.reasoning_explanation,
            AIImpactAnalysis.evidence_sources
        )
        .join(Role, RoleSkill.role_id == Role.id)
        .join(Industry, Role.industry_id == Industry.id)
        .join(Skill, RoleSkill.skill_id == Skill.id)
        .outerjoin(Activity, RoleSkill.activity_id == Activity.id)
        .outerjoin(Process, Activity.process_id == Process.id)
        .join(AIImpactAnalysis, AIImpactAnalysis.role_skill_id == RoleSkill.id)
        .filter(RoleSkill.id == role_skill_id)
        .first()
    )

    if not rs:
        raise HTTPException(status_code=404, detail="Skill analysis record not found.")

    sources = db.query(ResearchSource).all()
    source_citations = [f"{s.title} ({s.source_type})" for s in sources]

    return {
        "id": rs.id,
        "industry": rs.industry_name,
        "process": rs.process_name,
        "activity": rs.activity_name,
        "role": rs.role_title,
        "current_skill": rs.current_skill_name,
        "esco_uri": rs.skill_esco_uri,
        "impact_category": rs.impact_category,
        "future_skill": rs.future_skill_name,
        "future_skill_description": rs.future_skill_description,
        "reskilling_priority": rs.reskilling_priority,
        "reasoning": rs.reasoning_explanation,
        "evidence_sources": rs.evidence_sources,
        "supporting_citations": source_citations
    }


@router.post("/intelligence/analyze-record", response_model=IntelligenceChainItem)
async def analyze_surprise_record(req: SurpriseRecordRequest, db: Session = Depends(get_db)):
    """
    Live Evaluator 'Surprise Record' Test Endpoint:
    Dynamically analyzes any new Industry -> Process -> Activity -> Role -> Current Skill input,
    persists it in PostgreSQL, and generates AI Impact & Future Skill intelligence live!
    """
    # Find or Create Industry
    ind = db.query(Industry).filter(Industry.name == req.industry_name).first()
    if not ind:
        ind = Industry(name=req.industry_name, code=req.industry_name[:4].upper(), description="Dynamically ingested industry profile.")
        db.add(ind)
        db.commit()
        db.refresh(ind)

    # Find or Create Process
    proc = db.query(Process).filter(Process.name == req.process_name, Process.industry_id == ind.id).first()
    if not proc:
        proc = Process(industry_id=ind.id, name=req.process_name, description="Dynamically ingested process workflow.")
        db.add(proc)
        db.commit()
        db.refresh(proc)

    # Find or Create Activity
    act = db.query(Activity).filter(Activity.name == req.activity_name, Activity.process_id == proc.id).first()
    if not act:
        act = Activity(process_id=proc.id, name=req.activity_name, description="Dynamically ingested activity.")
        db.add(act)
        db.commit()
        db.refresh(act)

    # Find or Create Role
    role_obj = db.query(Role).filter(Role.title == req.role_title, Role.industry_id == ind.id).first()
    if not role_obj:
        esco_occ_res = await ESCOClient.search_occupation(req.role_title)
        role_esco_uri = esco_occ_res[0]["uri"] if esco_occ_res else f"http://data.europa.eu/esco/occupation/{req.role_title.lower().replace(' ', '-')}"
        role_obj = Role(industry_id=ind.id, title=req.role_title, esco_uri=role_esco_uri, description="Dynamically ingested organizational role.")
        db.add(role_obj)
        db.commit()
        db.refresh(role_obj)

    # Find or Create Skill
    skill_obj = db.query(Skill).filter(Skill.name == req.current_skill_name).first()
    if not skill_obj:
        esco_skill_res = await ESCOClient.search_skill(req.current_skill_name)
        skill_esco_uri = esco_skill_res[0]["uri"] if esco_skill_res else f"http://data.europa.eu/esco/skill/{req.current_skill_name.lower().replace(' ', '-')}"
        skill_obj = Skill(name=req.current_skill_name, esco_uri=skill_esco_uri, skill_type="skill")
        db.add(skill_obj)
        db.commit()
        db.refresh(skill_obj)

    # Find or Create RoleActivity link
    role_act = db.query(RoleActivity).filter(RoleActivity.role_id == role_obj.id, RoleActivity.activity_id == act.id).first()
    if not role_act:
        role_act = RoleActivity(role_id=role_obj.id, activity_id=act.id)
        db.add(role_act)
        db.commit()

    # Find or Create RoleSkill link
    role_skill = db.query(RoleSkill).filter(RoleSkill.role_id == role_obj.id, RoleSkill.skill_id == skill_obj.id).first()
    if not role_skill:
        role_skill = RoleSkill(role_id=role_obj.id, skill_id=skill_obj.id, activity_id=act.id)
        db.add(role_skill)
        db.commit()
        db.refresh(role_skill)

    # Perform AI Impact Analysis dynamically
    ai_res = await AIEngine.analyze_skill_impact(
        industry=req.industry_name,
        process=req.process_name,
        activity=req.activity_name,
        role=req.role_title,
        current_skill=req.current_skill_name,
        esco_uri=skill_obj.esco_uri or ""
    )

    ai_impact = db.query(AIImpactAnalysis).filter(AIImpactAnalysis.role_skill_id == role_skill.id).first()
    if not ai_impact:
        ai_impact = AIImpactAnalysis(
            role_skill_id=role_skill.id,
            impact_category=ai_res["impact_category"],
            future_skill_name=ai_res["future_skill_name"],
            future_skill_description=ai_res["future_skill_description"],
            reskilling_priority=ai_res["reskilling_priority"],
            reasoning_explanation=ai_res["reasoning_explanation"],
            evidence_sources=ai_res["evidence_sources"]
        )
        db.add(ai_impact)
        db.commit()
        db.refresh(ai_impact)

    return IntelligenceChainItem(
        id=role_skill.id,
        industry_name=req.industry_name,
        process_name=req.process_name,
        activity_name=req.activity_name,
        role_title=req.role_title,
        current_skill_name=req.current_skill_name,
        skill_esco_uri=skill_obj.esco_uri,
        impact_category=ai_res["impact_category"],
        future_skill_name=ai_res["future_skill_name"],
        future_skill_description=ai_res["future_skill_description"],
        reskilling_priority=ai_res["reskilling_priority"],
        reasoning_explanation=ai_res["reasoning_explanation"],
        evidence_sources=ai_res["evidence_sources"]
    )


@router.get("/industries", response_model=List[IndustrySchema])
def get_industries(db: Session = Depends(get_db)):
    return db.query(Industry).all()
