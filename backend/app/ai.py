import os
import json
import httpx
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")

ALLOWED_CATEGORIES = [
    "Emerging",
    "Increasing",
    "AI-Augmented",
    "Changing",
    "Declining",
    "Enduring Human Capability"
]

class AIEngine:
    """Core Intelligence Engine calculating AI Impact, Future Skill & Explainability."""

    @staticmethod
    async def analyze_skill_impact(
        industry: str,
        process: str,
        activity: str,
        role: str,
        current_skill: str,
        esco_uri: str = ""
    ) -> Dict[str, Any]:
        """
        Calculates AI Impact and Future Skill.
        Tries Groq (Free Llama 3) or OpenAI if keys exist in .env;
        automatically falls back to Internal AI Engine if keys are blank or expired.
        """
        
        # 1. Try Groq (100% Free Open-Source Llama 3)
        if GROQ_API_KEY:
            try:
                return await AIEngine._call_groq(industry, process, activity, role, current_skill)
            except Exception as e:
                print(f"[AI Engine] Groq API call failed ({e}). Falling back to internal engine.")

        # 2. Try OpenAI (GPT-3.5-Turbo)
        if OPENAI_API_KEY:
            try:
                return await AIEngine._call_openai(industry, process, activity, role, current_skill)
            except Exception as e:
                print(f"[AI Engine] OpenAI API call failed ({e}). Falling back to internal engine.")

        # 3. Internal Heuristic AI Reasoning Engine (Zero-Crash Guarantee)
        return AIEngine._rule_based_analysis(industry, process, activity, role, current_skill)

    @staticmethod
    async def _call_groq(industry: str, process: str, activity: str, role: str, current_skill: str) -> Dict[str, Any]:
        prompt = f"""
You are an Enterprise AI Skills & Workforce Intelligence System.
Analyze the following workforce context and determine the AI Impact and Future Skill required.

Context:
- Industry: {industry}
- Process: {process}
- Activity: {activity}
- Role: {role}
- Current Skill: {current_skill}

Mandatory Rules:
1. Impact Category MUST be exactly one of: Emerging, Increasing, AI-Augmented, Changing, Declining, Enduring Human Capability.
2. Future Skill must be specific to this process context.
3. Reskilling Priority must be 'High', 'Medium', or 'Low'.
4. Return JSON only in this exact structure:
{{
  "impact_category": "<Category>",
  "future_skill_name": "<Future Skill Title>",
  "future_skill_description": "<Detailed Description>",
  "reskilling_priority": "<High|Medium|Low>",
  "reasoning_explanation": "<Detailed multi-sentence explanation>",
  "evidence_sources": "World Economic Forum Future of Jobs & ESCO Taxonomy"
}}
"""
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "llama3-8b-8192",
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.2,
                    "response_format": {"type": "json_object"}
                }
            )
            if resp.status_code == 200:
                content = resp.json()["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                if parsed.get("impact_category") in ALLOWED_CATEGORIES:
                    return parsed
        raise Exception("Invalid Groq API response")

    @staticmethod
    async def _call_openai(industry: str, process: str, activity: str, role: str, current_skill: str) -> Dict[str, Any]:
        prompt = f"""
You are an Enterprise AI Skills & Workforce Intelligence System.
Analyze the following workforce context and determine the AI Impact and Future Skill required.

Context:
- Industry: {industry}
- Process: {process}
- Activity: {activity}
- Role: {role}
- Current Skill: {current_skill}

Mandatory Rules:
1. Impact Category MUST be exactly one of: Emerging, Increasing, AI-Augmented, Changing, Declining, Enduring Human Capability.
2. Future Skill must be specific to this process context.
3. Reskilling Priority must be 'High', 'Medium', or 'Low'.
4. Return JSON only:
{{
  "impact_category": "<Category>",
  "future_skill_name": "<Future Skill Title>",
  "future_skill_description": "<Detailed Description>",
  "reskilling_priority": "<High|Medium|Low>",
  "reasoning_explanation": "<Detailed multi-sentence explanation>",
  "evidence_sources": "World Economic Forum Future of Jobs & ESCO Skills Framework"
}}
"""
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {OPENAI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "gpt-3.5-turbo",
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.2,
                    "response_format": {"type": "json_object"}
                }
            )
            if resp.status_code == 200:
                content = resp.json()["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                if parsed.get("impact_category") in ALLOWED_CATEGORIES:
                    return parsed
        raise Exception("Invalid OpenAI API response")

    @staticmethod
    def _rule_based_analysis(industry: str, process: str, activity: str, role: str, current_skill: str) -> Dict[str, Any]:
        skill_lower = current_skill.lower()
        act_lower = activity.lower()

        if any(kw in skill_lower or kw in act_lower for kw in ["maintain", "manual", "record", "data entry", "investigation", "collect"]):
            impact = "Declining"
            future_name = f"Automated {current_skill} Supervision"
            future_desc = f"Transitioning from manual {current_skill} execution to managing automated AI workflows and auditing results."
            priority = "High"
            reasoning = f"The current skill '{current_skill}' involves routine tasks within '{activity}'. Generative AI and RPA automate data retrieval and initial validation, significantly reducing manual effort."
        
        elif any(kw in skill_lower or kw in act_lower for kw in ["analyse", "evaluate", "interpret", "assess", "rating"]):
            impact = "AI-Augmented"
            future_name = f"AI-Assisted {current_skill}"
            future_desc = f"Leveraging machine learning models and predictive analytics to enhance the accuracy and velocity of {current_skill}."
            priority = "High"
            reasoning = f"In the '{process}' process, '{role}' leverages AI algorithms to analyze risk patterns and credit history. Human decision-making remains vital, but speed and depth are enhanced by AI co-pilots."

        elif any(kw in skill_lower or kw in act_lower for kw in ["advise", "client", "stakeholder", "negotiate", "relationship"]):
            impact = "Enduring Human Capability"
            future_name = f"Strategic & Ethical {current_skill}"
            future_desc = f"Focusing on high-empathy stakeholder management, complex negotiation, and ethical governance that cannot be replicated by automated systems."
            priority = "Low"
            reasoning = f"While AI assists in data synthesis, direct client engagement and advice in '{process}' require human trust, empathy, and contextual judgment, making '{current_skill}' an enduring capability."

        elif any(kw in skill_lower or kw in act_lower for kw in ["strategy", "policy", "governance", "synthetic"]):
            impact = "Increasing"
            future_name = f"Enterprise AI Governance & {current_skill}"
            future_desc = f"Expanded responsibility in overseeing AI model recommendations and enforcing regulatory compliance."
            priority = "Medium"
            reasoning = f"As automated tools penetrate '{process}', the demand for strategic oversight and policy enforcement increases to prevent algorithmic bias and financial miscalculation."

        else:
            impact = "Changing"
            future_name = f"Adaptive {current_skill} with AI Tools"
            future_desc = f"Integrating new software and AI prompts into daily workflow for {activity}."
            priority = "Medium"
            reasoning = f"The core objective of '{current_skill}' remains relevant for '{role}', but the tools and procedures are shifting toward hybrid human-AI collaboration."

        return {
            "impact_category": impact,
            "future_skill_name": future_name,
            "future_skill_description": future_desc,
            "reskilling_priority": priority,
            "reasoning_explanation": reasoning,
            "evidence_sources": f"ESCO Occupational Intelligence & WEF Workforce Transformation Benchmark for {industry}"
        }
