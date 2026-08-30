import React, { useEffect, useState } from 'react';
import { fetchIntelligenceChain } from '../api';
import { HelpCircle, Search } from 'lucide-react';

export default function Matrix({ onSelectExplain }) {
  const [chain, setChain] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchIntelligenceChain()
      .then(res => {
        setChain(res);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const categories = [
    'All',
    'Emerging',
    'Increasing',
    'AI-Augmented',
    'Changing',
    'Declining',
    'Enduring Human Capability'
  ];

  const filtered = chain.filter(item => {
    const matchesCategory = filterCategory === 'All' || item.impact_category === filterCategory;
    const matchesSearch = 
      item.role_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.current_skill_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.process_name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Skill Intelligence Matrix...</div>;
  if (error) return <div style={{ padding: '3rem', color: 'var(--accent-rose)' }}>Error: {error}</div>;

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', background: '#ffffff' }}>
      
      {/* Header & Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>AI Skills Impact Matrix</h2>
          <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.2rem' }}>
            Systematic classification of workforce skills across process workflows.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#64748b" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search Role or Skill..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '0.5rem 0.8rem 0.5rem 2.4rem',
                color: '#0f172a',
                fontSize: '0.85rem',
                fontWeight: '600',
                outline: 'none',
                width: '210px'
              }}
            />
          </div>

          {/* Category Filter */}
          <select 
            value={filterCategory} 
            onChange={e => setFilterCategory(e.target.value)}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              padding: '0.5rem 0.8rem',
              color: '#0f172a',
              fontSize: '0.85rem',
              fontWeight: '600',
              outline: 'none'
            }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="custom-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Process & Activity</th>
              <th>Current Skill</th>
              <th>AI Impact Category</th>
              <th>Calculated Future Skill</th>
              <th>Reskilling Priority</th>
              <th>Explainability</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                <td style={{ fontWeight: '800', color: '#059669' }}>{item.role_title}</td>
                <td>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>{item.process_name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{item.activity_name}</div>
                </td>
                <td style={{ fontWeight: '700', color: '#0f172a' }}>{item.current_skill_name}</td>
                <td>
                  <span className={`impact-badge badge-${item.impact_category.toLowerCase().replace(' ', '-')}`}>
                    {item.impact_category}
                  </span>
                </td>
                <td style={{ color: '#0284c7', fontWeight: '700' }}>{item.future_skill_name}</td>
                <td>
                  <span style={{ 
                    fontSize: '0.78rem', 
                    fontWeight: '800', 
                    color: item.reskilling_priority === 'High' ? '#e11d48' : '#059669' 
                  }}>
                    {item.reskilling_priority} Priority
                  </span>
                </td>
                <td>
                  <button 
                    onClick={() => onSelectExplain(item.id)}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#059669',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <HelpCircle size={14} /> Explain
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
