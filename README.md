# MODUS Enterprise AI Build Challenge — Assignment 5
## AI Future Skills Intelligence Engine

A working enterprise AI application built from scratch to model, analyze, and predict workforce skill transformations across process workflows.

---

## 🎯 Executive Overview

This application fulfills all requirements of **Assignment 5 (AI Future Skills Intelligence Engine)** specified in the **MODUS Enterprise AI Build Challenge**:

1. **Connected Intelligence Chain**:
   $$\text{Process} \longrightarrow \text{Activity} \longrightarrow \text{Role} \longrightarrow \text{Current Skill} \longrightarrow \text{AI Impact} \longrightarrow \text{Future Skill}$$
2. **6 Standard AI Impact Classifications**:
   - `Emerging`
   - `Increasing`
   - `AI-Augmented`
   - `Changing`
   - `Declining`
   - `Enduring Human Capability`
3. **Executive Q&A Dashboard**: Answers the 4 core executive questions directly from persistent PostgreSQL intelligence.
4. **"Surprise Record" Dynamic Evaluator**: Accepts any un-seeded industry, process, role, or skill live during evaluation and generates dynamic LLM intelligence without relying on hardcoded outputs.
5. **100% Free & Open Tech Stack**: Operates using free open-source components (PostgreSQL, FastAPI, React, ESCO API, and Meta's Llama 3 LLM via Groq API).

---

## 🏛️ System Architecture

```text
 ┌─────────────────────────────────────────────────────────────────────────┐
 │ USER INTERFACE LAYER (React 18 + Vite)                                  │
 │ • 3-Tab Executive Platinum & Slate UI (Dashboard, Matrix, Tester)       │
 └────────────────────────────────────┬────────────────────────────────────┘
                                      │ REST HTTP (JSON)
                                      ▼
 ┌─────────────────────────────────────────────────────────────────────────┐
 │ APPLICATION / API LAYER (Python FastAPI + Uvicorn)                       │
 │ • Async REST Endpoints, Pydantic Serialization, CORS Management         │
 └──────────────────┬─────────────────┬──────────────────┬─────────────────┘
                    │                 │                  │
                    ▼                 ▼                  ▼
 ┌──────────────────────┐   ┌──────────────────┐   ┌──────────────────────┐
 │ EXTERNAL TAXONOMY    │   │ AI INTELLIGENCE  │   │ DATA PERSISTENCE     │
 │ ESCO Web Service API │   │ Meta Llama 3 LLM │   │ PostgreSQL 16 DB     │
 │ (European Commission)│   │ (Groq API) +     │   │ (SQLAlchemy ORM      │
 │ Standardized Roles   │   │ Heuristic Fallback│  │ 8 Relational Tables) │
 └──────────────────────┘   └──────────────────┘   └──────────────────────┘
```

---

## 🗄️ Database Schema & Data Models

The relational schema is persisted in **PostgreSQL** (`future_skills_db`) using SQLAlchemy ORM:

| Table Name | Description | Key Relationships |
| :--- | :--- | :--- |
| `industries` | Industry domains (e.g., Banking, Healthcare) | 1-to-Many with `processes` |
| `processes` | Business processes within an industry | Many-to-1 with `industries`, 1-to-Many with `activities` |
| `activities` | Tasks performed within a process | Many-to-1 with `processes` |
| `roles` | Organizational job titles | Linked to `activities` & `skills` via junction tables |
| `role_activities` | Junction mapping roles to activities | Many-to-Many junction |
| `skills` | Standardized skills (ESCO Taxonomy) | Linked to `roles` via `role_skills` |
| `role_skills` | Junction mapping skills to roles | Many-to-Many junction |
| `ai_impact_analysis` | Calculated AI Impact & Future Skill | References `process_id`, `role_id`, `skill_id` |
| `research_sources` | Citations & evidence metadata | References `ai_impact_analysis` |

---

## 📜 Model & Library Licenses Inventory

All components used in this application are **100% free, open-source, or free-tier**:

| Component / Library | License | Usage Purpose |
| :--- | :--- | :--- |
| **Python 3.10+** | Python Software Foundation License (PSFL) | Core backend programming language |
| **FastAPI** | MIT License | High-performance async REST Web Framework |
| **SQLAlchemy** | MIT License | Object-Relational Mapper (ORM) |
| **PostgreSQL 16** | PostgreSQL License (Open Source) | Production relational database |
| **Meta Llama 3 8B** | Llama 3 Community License | Generative LLM for dynamic AI impact reasoning |
| **Groq Cloud API** | Free Tier API | High-speed cloud LLM inference engine |
| **ESCO Web API** | Creative Commons Attribution 4.0 (CC BY 4.0) | European Commission standardized taxonomy |
| **React 18 & Vite** | MIT License | Frontend user interface framework |
| **Lucide Icons** | ISC License | Executive UI icons |

---

## ⚙️ Quick Start & Setup Instructions

### Prerequisites:
- Python 3.10+ installed
- Node.js 18+ installed
- PostgreSQL installed and running locally on port `5432`

---

### Step 1: Database Setup (PostgreSQL)

Open your terminal or SQL Shell (psql) and create the database:
```sql
CREATE DATABASE future_skills_db;
```

---

### Step 2: Backend Setup & Seeding

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create your `.env` file from the provided template:
   ```bash
   cp .env.example .env
   ```
   *Edit `.env` to set your PostgreSQL password and optional `GROQ_API_KEY`.*

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Seed the database with Banking & Financial Services process intelligence:
   ```bash
   python seed.py
   ```

5. Launch the backend server:
   ```bash
   python run.py
   ```
   *(Backend will start on `http://127.0.0.1:8000`)*

---

### Step 3: Frontend Setup

1. In a new terminal, navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```
   *(Frontend will be live at `http://localhost:5173`)*

---

## 🧪 How to Demonstrate the "Surprise Record Test" Live

1. Open **`http://localhost:5173`** in your browser.
2. Click on the **`3. Live Evaluator Tester`** tab on the top right.
3. Select a preset test case (**Healthcare**, **Manufacturing**, **Retail**) or type any new custom input:
   - **Industry**: `Telecommunications & 5G Infrastructure`
   - **Process**: `Network Outage Management`
   - **Activity**: `Detect tower signal degradation`
   - **Role**: `Network Operations Engineer`
   - **Current Skill**: `Manual network log analysis`
4. Click **`Analyze Record Live`**.
5. Observe live processing: Meta's **Llama 3 LLM** calculates the AI Impact Category (`Declining`), Future Skill (*"Automated Log Analysis Supervision"*), and System Rationale, persisting all records permanently in PostgreSQL.

---

## ✅ PDF Assessment Requirements Compliance Matrix

| PDF Requirement | Status | Verification Location |
| :--- | :---: | :--- |
| **Real Frontend, Backend, DB & AI Layer** | ✅ Pass | React 18 + FastAPI + PostgreSQL + Llama 3 LLM |
| **Connected Intelligence Chain** | ✅ Pass | `Process -> Activity -> Role -> Skill -> AI Impact -> Future Skill` |
| **6 Impact Categories** | ✅ Pass | Classified in [ai.py](file:///c:/personal%20projects/AI-Project/backend/app/ai.py) & rendered on UI badges |
| **Executive Q&A Dashboard** | ✅ Pass | Answers 4 questions directly on Tab 1 |
| **Explainability Traceability** | ✅ Pass | Modal popup with lineage path & ESCO citations |
| **"Surprise Record" Live Test** | ✅ Pass | Tab 3 dynamic POST endpoint with PostgreSQL storage |
| **100% Free Technology** | ✅ Pass | PostgreSQL, ESCO API, Groq Llama 3 Free Tier |
