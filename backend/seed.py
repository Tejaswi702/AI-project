import sys
import os
import asyncio

# Ensure backend root is in sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.db import engine, Base, SessionLocal
from app.models import Industry, Process, Activity, Role, RoleActivity, Skill, RoleSkill, AIImpactAnalysis, ResearchSource
from app.esco import ESCOClient, FALLBACK_ESCO_SKILLS
from app.ai import AIEngine

async def seed_database():
    print("[Seed] Initializing database tables...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(Industry).filter(Industry.name == "Banking & Financial Services").first():
            print("[Seed] Banking & Financial Services data already exists in database. Skipping seed.")
            return

        print("[Seed] Seeding Banking & Financial Services Industry...")
        banking = Industry(
            name="Banking & Financial Services",
            code="BFS",
            description="Retail & Commercial Banking, Credit Operations, Risk Management & Wealth Advisory."
        )
        db.add(banking)
        db.commit()
        db.refresh(banking)

        # Processes
        p1 = Process(industry_id=banking.id, name="Credit Assessment", description="Evaluating corporate & individual borrower risk profiles.")
        p2 = Process(industry_id=banking.id, name="Financial Risk & Portfolio Management", description="Monitoring asset exposure and market volatility.")
        p3 = Process(industry_id=banking.id, name="Regulatory Compliance & Fraud Audit", description="AML auditing and regulatory oversight.")

        db.add_all([p1, p2, p3])
        db.commit()
        db.refresh(p1)
        db.refresh(p2)
        db.refresh(p3)

        # Activities for Credit Assessment
        a1 = Activity(process_id=p1.id, name="Evaluate customer creditworthiness", description="Reviewing income, credit scores, and collateral quality.")
        a2 = Activity(process_id=p1.id, name="Analyse personal/corporate financial statements", description="Examining balance sheets and cash flow ratios.")
        a3 = Activity(process_id=p1.id, name="Perform debt investigation & credit risk profiling", description="Auditing past debt obligations and payment delinquency.")
        
        # Activities for Risk Management
        a4 = Activity(process_id=p2.id, name="Monitor market risk exposure", description="Stress testing capital allocation against liquidity risks.")
        
        # Activities for Compliance
        a5 = Activity(process_id=p3.id, name="Audit anti-money laundering transactions", description="Reviewing suspicious activity reports (SAR).")

        db.add_all([a1, a2, a3, a4, a5])
        db.commit()
        for act in [a1, a2, a3, a4, a5]:
            db.refresh(act)

        # Roles
        r1 = Role(industry_id=banking.id, title="Credit Analyst", esco_uri="http://data.europa.eu/esco/occupation/credit-analyst", description="Analyses financial risk and evaluates loan applications.")
        r2 = Role(industry_id=banking.id, title="Financial Analyst", esco_uri="http://data.europa.eu/esco/occupation/financial-analyst", description="Evaluates financial performance and portfolio trends.")
        r3 = Role(industry_id=banking.id, title="Compliance Officer", esco_uri="http://data.europa.eu/esco/occupation/compliance-officer", description="Enforces regulatory standards and risk policies.")

        db.add_all([r1, r2, r3])
        db.commit()
        for r in [r1, r2, r3]:
            db.refresh(r)

        # Map Roles to Activities
        db.add_all([
            RoleActivity(role_id=r1.id, activity_id=a1.id),
            RoleActivity(role_id=r1.id, activity_id=a2.id),
            RoleActivity(role_id=r1.id, activity_id=a3.id),
            RoleActivity(role_id=r2.id, activity_id=a4.id),
            RoleActivity(role_id=r3.id, activity_id=a5.id)
        ])
        db.commit()

        # Seed Skills from ESCO Client
        skills_data = [
            ("Advise on credit rating", "http://data.europa.eu/esco/skill/credit-rating-advice", r1, a1),
            ("Advise on risk management", "http://data.europa.eu/esco/skill/risk-mgmt-advice", r1, a1),
            ("Analyse financial risk", "http://data.europa.eu/esco/skill/financial-risk-analysis", r1, a2),
            ("Analyse loans", "http://data.europa.eu/esco/skill/loan-analysis", r1, a1),
            ("Analyse credit history of potential customers", "http://data.europa.eu/esco/skill/credit-history-analysis", r1, a3),
            ("Apply credit risk policy", "http://data.europa.eu/esco/skill/credit-risk-policy", r1, a1),
            ("Interpret financial statements", "http://data.europa.eu/esco/skill/interpret-financial-statements", r1, a2),
            ("Maintain client debt records", "http://data.europa.eu/esco/skill/debt-records", r1, a3),
            ("Perform debt investigation", "http://data.europa.eu/esco/skill/debt-investigation", r1, a3),
            ("Synthesise financial information", "http://data.europa.eu/esco/skill/synthesise-financial-info", r1, a2),
            ("Build financial models", "http://data.europa.eu/esco/skill/fin-modeling", r2, a4),
            ("Conduct anti-money laundering audit", "http://data.europa.eu/esco/skill/aml-audit", r3, a5)
        ]

        print("[Seed] Processing ESCO skills & generating calculated AI Impact intelligence...")
        for s_name, s_uri, role_obj, act_obj in skills_data:
            skill = db.query(Skill).filter(Skill.name == s_name).first()
            if not skill:
                skill = Skill(name=s_name, esco_uri=s_uri, skill_type="skill")
                db.add(skill)
                db.commit()
                db.refresh(skill)

            role_skill = RoleSkill(role_id=role_obj.id, skill_id=skill.id, activity_id=act_obj.id)
            db.add(role_skill)
            db.commit()
            db.refresh(role_skill)

            # Analyze AI Impact dynamically
            ai_res = await AIEngine.analyze_skill_impact(
                industry=banking.name,
                process=act_obj.process.name,
                activity=act_obj.name,
                role=role_obj.title,
                current_skill=skill.name,
                esco_uri=skill.esco_uri or ""
            )

            impact_analysis = AIImpactAnalysis(
                role_skill_id=role_skill.id,
                impact_category=ai_res["impact_category"],
                future_skill_name=ai_res["future_skill_name"],
                future_skill_description=ai_res["future_skill_description"],
                reskilling_priority=ai_res["reskilling_priority"],
                reasoning_explanation=ai_res["reasoning_explanation"],
                evidence_sources=ai_res["evidence_sources"]
            )
            db.add(impact_analysis)
            db.commit()

        # Seed Research Sources
        src1 = ResearchSource(title="Official European ESCO Classification (v1.2.1)", source_type="ESCO API", url="https://ec.europa.eu/esco/api", citation_data="European Commission Occupations & Skills Taxonomy.")
        src2 = ResearchSource(title="WEF Future of Jobs Report 2023 - Financial Services", source_type="Public Research", url="https://www.weforum.org", citation_data="Analysis of automation impact on credit analysts and compliance roles.")
        db.add_all([src1, src2])
        db.commit()

        print("[Seed] Database seeding completed successfully!")

    except Exception as e:
        db.rollback()
        print(f"[Seed Error] Failed to seed database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
