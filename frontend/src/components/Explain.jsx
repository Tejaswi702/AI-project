import React, { useEffect, useState } from 'react';
import { fetchExplainability } from '../api';
import { HelpCircle, X, Sparkles, BookOpen, Layers, CheckCircle } from 'lucide-react';

export default function Explain({ recordId, onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!recordId) return;
    setLoading(true);
    fetchExplainability(recordId)
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [recordId]);

  if (!recordId) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ background: '#ffffff', color: '#0f172a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'rgba(5, 150, 105, 0.1)', padding: '0.6rem', borderRadius: '12px', border: '1px solid rgba(5, 150, 105, 0.3)' }}>
              <HelpCircle size={22} color="#059669" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>Explainability Analysis</h2>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Why does the system believe this conclusion?</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '0.4rem' }}>
            <X size={20} />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
            Calculating explainability trace...
          </div>
        ) : error ? (
          <div style={{ color: '#e11d48', padding: '1rem' }}>{error}</div>
        ) : data ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* Intelligence Lineage Path */}
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: '700', letterSpacing: '0.05em' }}>
                Intelligence Lineage Path
              </span>
              <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#0f172a', marginTop: '0.35rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#0284c7' }}>{data.industry}</span> → 
                <span>{data.process}</span> → 
                <span>{data.activity}</span> → 
                <span style={{ color: '#059669' }}>{data.role}</span> → 
                <strong style={{ color: '#0f172a' }}>{data.current_skill}</strong>
              </div>
            </div>

            {/* AI Impact Classification & Future Skill */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>Calculated AI Impact</span>
                <div style={{ marginTop: '0.4rem' }}>
                  <span className={`impact-badge badge-${data.impact_category.toLowerCase().replace(' ', '-')}`}>
                    <Sparkles size={14} /> {data.impact_category}
                  </span>
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700' }}>Reskilling Priority</span>
                <div style={{ marginTop: '0.4rem', fontWeight: '800', color: data.reskilling_priority === 'High' ? '#e11d48' : '#059669' }}>
                  {data.reskilling_priority} Priority
                </div>
              </div>
            </div>

            {/* Future Skill Title & Desc */}
            <div style={{ background: '#f0fdf4', padding: '1.1rem', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: '#15803d', fontWeight: '800' }}>
                Recommended Future Skill
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: '800', marginTop: '0.2rem', color: '#0f172a' }}>
                {data.future_skill}
              </div>
              <p style={{ fontSize: '0.85rem', color: '#166534', marginTop: '0.35rem', lineHeight: '1.5' }}>
                {data.future_skill_description}
              </p>
            </div>

            {/* Deep Reasoning Explanation */}
            <div>
              <h4 style={{ fontSize: '0.9rem', color: '#0f172a', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '800' }}>
                <Layers size={16} color="#0284c7" /> Algorithmic Rationale & Justification
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#334155', lineHeight: '1.6', background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                {data.reasoning}
              </p>
            </div>

            {/* Evidence & Sources */}
            <div>
              <h4 style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700' }}>
                <BookOpen size={15} /> Supporting Evidence Sources & ESCO Taxonomy
              </h4>
              <ul style={{ fontSize: '0.8rem', color: '#475569', paddingLeft: '1.2rem', lineHeight: '1.6' }}>
                <li>{data.evidence_sources}</li>
                {data.esco_uri && <li>ESCO Standardization URI: <code style={{ color: '#0284c7', fontSize: '0.75rem' }}>{data.esco_uri}</code></li>}
                {data.supporting_citations && data.supporting_citations.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

          </div>
        ) : null}
      </div>
    </div>
  );
}
