import React, { useEffect, useState } from 'react';
import { fetchExecutiveSummary } from '../api';
import { Sparkles, TrendingDown, Users, HelpCircle } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExecutiveSummary()
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Executive Intelligence Answers...</div>;
  if (error) return <div style={{ padding: '3rem', color: 'var(--accent-rose)' }}>Error: {error}</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Step 1 Header Banner */}
      <div className="glass-panel" style={{ padding: '1.75rem 2rem', background: '#ffffff', border: '1px solid #e2e8f0' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>
          Executive Assessment Intelligence Summary
        </h2>
        <p style={{ fontSize: '0.88rem', color: '#475569', marginTop: '0.3rem' }}>
          Calculated dynamically from PostgreSQL database models & ESCO taxonomy. Answers the 4 core executive questions.
        </p>

        {/* 4 Summary Stat Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1.25rem' }}>
          <div style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Industries</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#0284c7', marginTop: '0.1rem' }}>{data.total_industries}</div>
          </div>
          <div style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Processes</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#059669', marginTop: '0.1rem' }}>{data.total_processes}</div>
          </div>
          <div style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Roles</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#7c3aed', marginTop: '0.1rem' }}>{data.total_roles}</div>
          </div>
          <div style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Skills Assessed</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#d97706', marginTop: '0.1rem' }}>{data.total_skills_analyzed}</div>
          </div>
        </div>
      </div>

      {/* Questions 1 & 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        
        {/* Q1: Top Future Skills Needed */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <Sparkles size={22} color="#059669" />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>Question 1: Top Future Skills Needed</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Skills where AI augments human performance</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.top_future_skills.map((item, idx) => (
              <div key={idx} style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a' }}>{item.future_skill}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.15rem' }}>Target Role: {item.role}</div>
                </div>
                <span className="impact-badge badge-ai-augmented">
                  AI-Augmented
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Q2: Declining Skills */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <TrendingDown size={22} color="#e11d48" />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>Question 2: Skills Declining due to Automation</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Routine manual tasks automated by AI & RPA</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.declining_skills.map((item, idx) => (
              <div key={idx} style={{ background: '#f8fafc', padding: '0.9rem 1.1rem', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a' }}>{item.skill}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.15rem' }}>Target Role: {item.role}</div>
                </div>
                <span className="impact-badge badge-declining">
                  Declining
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Questions 3 & 4 */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
          <Users size={22} color="#0284c7" />
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>Question 3: Roles Requiring Greatest Reskilling</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Roles ranked by volume of high-priority skill shifts</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {data.highest_reskilling_roles.map((r, idx) => (
            <div key={idx} style={{ background: '#f8fafc', padding: '1.1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '800', fontSize: '1rem', color: '#0f172a' }}>{r.role}</span>
                <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: r.reskilling_level === 'High' ? 'rgba(225, 29, 72, 0.1)' : 'rgba(217, 119, 6, 0.1)', color: r.reskilling_level === 'High' ? '#e11d48' : '#d97706', fontWeight: '700', border: '1px solid rgba(0,0,0,0.05)' }}>
                  {r.reskilling_level} Priority
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.4rem' }}>
                Industry: {r.industry}
              </p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.82rem', color: '#0284c7', fontWeight: '700' }}>
                {r.high_reskilling_count} High-Priority Skill Shifts Mapped
              </div>
            </div>
          ))}
        </div>

        {/* Q4 System Calculation Rationale */}
        <div style={{ marginTop: '1.75rem', padding: '1.25rem', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', color: '#15803d', fontSize: '0.95rem', marginBottom: '0.4rem' }}>
            <HelpCircle size={18} /> Question 4: System Rationale ("Why does the system believe this?")
          </div>
          <p style={{ fontSize: '0.88rem', color: '#166534', lineHeight: '1.6' }}>
            {data.executive_rationales.top_future_skills_rationale}
          </p>
        </div>
      </div>

    </div>
  );
}
