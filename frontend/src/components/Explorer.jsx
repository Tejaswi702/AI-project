import React, { useEffect, useState } from 'react';
import { fetchIntelligenceChain } from '../api';
import { Layers, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';

export default function Explorer({ onSelectExplain }) {
  const [chain, setChain] = useState([]);
  const [selectedRole, setSelectedRole] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIntelligenceChain()
      .then(res => {
        setChain(res);
        setLoading(false);
      });
  }, []);

  const roles = ['All', ...new Set(chain.map(c => c.role_title))];
  const filtered = selectedRole === 'All' ? chain : chain.filter(c => c.role_title === selectedRole);

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Lineage Explorer...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Selector Header */}
      <div className="glass-panel" style={{ padding: '1.25rem 1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Intelligence Lineage Explorer</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trace end-to-end impact from Process down to Future Skill.</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Filter by Role:</span>
          <select 
            value={selectedRole} 
            onChange={e => setSelectedRole(e.target.value)}
            style={{
              background: 'rgba(10, 13, 20, 0.8)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              padding: '0.5rem 0.9rem',
              color: 'var(--text-primary)',
              fontSize: '0.85rem'
            }}
          >
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      {/* Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map(item => (
          <div key={item.id} className="glass-panel" style={{ padding: '1.25rem 1.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
              
              <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(6, 182, 212, 0.3)', color: 'var(--accent-cyan)', fontWeight: '600', fontSize: '0.8rem' }}>
                Process: {item.process_name}
              </div>
              
              <ArrowRight size={14} color="var(--text-muted)" />
              
              <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid var(--border-glass)', fontSize: '0.8rem' }}>
                Activity: {item.activity_name}
              </div>

              <ArrowRight size={14} color="var(--text-muted)" />

              <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid var(--border-glow)', color: 'var(--accent-primary)', fontWeight: '700', fontSize: '0.85rem' }}>
                Role: {item.role_title}
              </div>

              <ArrowRight size={14} color="var(--text-muted)" />

              <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                Skill: {item.current_skill_name}
              </div>
            </div>

            <div style={{ marginTop: '1rem', paddingTop: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className={`impact-badge badge-${item.impact_category.toLowerCase().replace(' ', '-')}`}>
                  <Sparkles size={13} /> {item.impact_category}
                </span>
                <span style={{ fontWeight: '700', color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>
                  Future Skill: {item.future_skill_name}
                </span>
              </div>

              <button 
                onClick={() => onSelectExplain(item.id)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-glow)',
                  color: 'var(--accent-primary)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <HelpCircle size={14} /> Explain Rationale
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
