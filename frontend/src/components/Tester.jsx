import React, { useState } from 'react';
import { analyzeSurpriseRecord } from '../api';
import { Play, Sparkles, CheckCircle2, HelpCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Tester({ onSelectExplain }) {
  const [form, setForm] = useState({
    industry_name: '',
    process_name: '',
    activity_name: '',
    role_title: '',
    current_skill_name: ''
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await analyzeSurpriseRecord(form);
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const setSample = (ind, proc, act, role, skill) => {
    setForm({
      industry_name: ind,
      process_name: proc,
      activity_name: act,
      role_title: role,
      current_skill_name: skill
    });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.75rem' }}>
      
      {/* Form Panel */}
      <div className="glass-panel" style={{ padding: '1.75rem', background: '#ffffff' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0f172a' }}>
            <Sparkles size={22} color="#059669" /> Dynamic "Surprise Record" Live Evaluator
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>
            Enter ANY new Industry, Process, Role, or Skill to test live real-time analysis.
          </p>
        </div>

        {/* Quick Sample Buttons */}
        <div style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '700' }}>Quick Test Cases:</span>
          <button 
            type="button" 
            onClick={() => setSample('Healthcare', 'Emergency Care Intake', 'Check vital signs & log symptoms', 'Triage Nurse', 'Record patient vital signs')}
            style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem', borderRadius: '6px', background: 'rgba(5, 150, 105, 0.1)', border: '1px solid rgba(5, 150, 105, 0.3)', color: '#059669', cursor: 'pointer', fontWeight: '700' }}
          >
            Healthcare
          </button>
          <button 
            type="button" 
            onClick={() => setSample('Manufacturing', 'Assembly Line Quality Audit', 'Inspect automotive welding', 'Quality Control Inspector', 'Perform manual weld inspection')}
            style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem', borderRadius: '6px', background: 'rgba(2, 132, 199, 0.1)', border: '1px solid rgba(2, 132, 199, 0.3)', color: '#0284c7', cursor: 'pointer', fontWeight: '700' }}
          >
            Manufacturing
          </button>
          <button 
            type="button" 
            onClick={() => setSample('Retail', 'Inventory Planning', 'Stock forecasting & replenishment', 'Supply Chain Analyst', 'Calculate safety stock levels')}
            style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem', borderRadius: '6px', background: 'rgba(217, 119, 6, 0.1)', border: '1px solid rgba(217, 119, 6, 0.3)', color: '#d97706', cursor: 'pointer', fontWeight: '700' }}
          >
            Retail
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.78rem', color: '#475569', textTransform: 'uppercase', fontWeight: '700' }}>1. Industry Name</label>
            <input 
              type="text" 
              value={form.industry_name} 
              placeholder="e.g., Healthcare / Telecommunications"
              onChange={e => setForm({ ...form, industry_name: e.target.value })}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', marginTop: '0.3rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', color: '#0f172a', fontWeight: '600', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: '#475569', textTransform: 'uppercase', fontWeight: '700' }}>2. Business Process</label>
            <input 
              type="text" 
              value={form.process_name} 
              placeholder="e.g., Emergency Care Intake / Network Outage Management"
              onChange={e => setForm({ ...form, process_name: e.target.value })}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', marginTop: '0.3rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', color: '#0f172a', fontWeight: '600', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: '#475569', textTransform: 'uppercase', fontWeight: '700' }}>3. Key Activity</label>
            <input 
              type="text" 
              value={form.activity_name} 
              placeholder="e.g., Check vital signs / Detect tower signal degradation"
              onChange={e => setForm({ ...form, activity_name: e.target.value })}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', marginTop: '0.3rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', color: '#0f172a', fontWeight: '600', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: '#475569', textTransform: 'uppercase', fontWeight: '700' }}>4. Organizational Role</label>
            <input 
              type="text" 
              value={form.role_title} 
              placeholder="e.g., Triage Nurse / Network Operations Engineer"
              onChange={e => setForm({ ...form, role_title: e.target.value })}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', marginTop: '0.3rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', color: '#0f172a', fontWeight: '600', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: '#475569', textTransform: 'uppercase', fontWeight: '700' }}>5. Current Skill</label>
            <input 
              type="text" 
              value={form.current_skill_name} 
              placeholder="e.g., Record patient vital signs / Manual network log analysis"
              onChange={e => setForm({ ...form, current_skill_name: e.target.value })}
              required
              style={{ width: '100%', padding: '0.65rem 0.9rem', marginTop: '0.3rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', color: '#0f172a', fontWeight: '600', outline: 'none' }}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: '0.5rem', justifyContent: 'center' }}>
            {loading ? (
              <>
                <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Analyzing Live via Groq LLM...
              </>
            ) : (
              <>
                <Play size={16} /> Analyze Record Live
              </>
            )}
          </button>
        </form>

        {error && (
          <div style={{ marginTop: '1rem', color: '#e11d48', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}
      </div>

      {/* Output Panel */}
      <div className="glass-panel" style={{ padding: '1.75rem', background: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {!result && !loading && (
          <div style={{ textAlign: 'center', color: '#64748b', padding: '2rem 1rem' }}>
            <Sparkles size={40} color="#059669" style={{ opacity: 0.6, marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.15rem', color: '#0f172a', marginBottom: '0.5rem', fontWeight: '800' }}>Dynamic Live Workspace</h3>
            <p style={{ fontSize: '0.88rem', lineHeight: '1.5', color: '#475569' }}>
              Select a sample or type any custom industry/role/skill, then click <strong>Analyze Record Live</strong> to see Groq (Llama 3 LLM) calculate the output and save it to PostgreSQL.
            </p>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', color: '#0284c7', padding: '2.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Loader2 size={42} color="#059669" style={{ animation: 'spin 1s linear infinite', marginBottom: '1.25rem' }} />
            <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>Generating LLM Intelligence...</div>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem', maxWidth: '360px', lineHeight: '1.5' }}>
              Querying ESCO API Taxonomy → Calling Meta Llama 3 LLM → Saving Record to PostgreSQL Database...
            </p>
          </div>
        )}

        {result && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontWeight: '800', fontSize: '1rem' }}>
              <CheckCircle2 size={22} /> Dynamic Live Intelligence Generated
            </div>

            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Lineage Trace</span>
              <div style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: '800', marginTop: '0.2rem' }}>
                {result.industry_name} → {result.process_name} → {result.role_title}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>AI Impact Category</span>
                <div style={{ marginTop: '0.3rem' }}>
                  <span className={`impact-badge badge-${result.impact_category.toLowerCase().replace(' ', '-')}`}>
                    {result.impact_category}
                  </span>
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>Reskilling Priority</span>
                <div style={{ marginTop: '0.3rem', fontWeight: '800', color: result.reskilling_priority === 'High' ? '#e11d48' : '#059669' }}>
                  {result.reskilling_priority} Priority
                </div>
              </div>
            </div>

            <div style={{ background: '#f0fdf4', padding: '1.1rem', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: '#15803d', fontWeight: '800' }}>Generated Future Skill</div>
              <div style={{ fontSize: '1.1rem', fontWeight: '800', marginTop: '0.2rem', color: '#0f172a' }}>{result.future_skill_name}</div>
              <p style={{ fontSize: '0.85rem', color: '#166534', marginTop: '0.4rem', lineHeight: '1.5' }}>
                {result.future_skill_description}
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '700', marginBottom: '0.3rem' }}>System Rationale & Justification</div>
              <p style={{ fontSize: '0.85rem', color: '#334155', background: '#f8fafc', padding: '0.9rem', borderRadius: '10px', lineHeight: '1.5', border: '1px solid #e2e8f0' }}>
                {result.reasoning_explanation}
              </p>
            </div>

            <button 
              onClick={() => onSelectExplain(result.id)}
              style={{
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                color: '#059669',
                padding: '0.65rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem'
              }}
            >
              <HelpCircle size={16} /> View Explainability Evidence & ESCO Citation
            </button>
          </div>
        )}
      </div>

      {/* Global Spin Keyframe Style */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
}
