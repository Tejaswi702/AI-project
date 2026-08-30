import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Matrix from './components/Matrix';
import Tester from './components/Tester';
import Explain from './components/Explain';
import { Cpu, BarChart3, Table2, PlayCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [explainId, setExplainId] = useState(null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
      
      {/* Super Simple Clean Top Navigation */}
      <header className="app-navbar">
        <div className="brand-logo">
          <div style={{ background: 'linear-gradient(135deg, #059669 0%, #0284c7 100%)', padding: '0.6rem', borderRadius: '12px', display: 'flex', alignItems: 'center' }}>
            <Cpu size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
              AI Future Skills Intelligence Engine
            </h1>
            <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
              MODUS Challenge • Process → Activity → Role → Current Skill → AI Impact → Future Skill
            </p>
          </div>
        </div>

        {/* 3 Simple Tab Buttons */}
        <nav className="nav-tabs">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <BarChart3 size={17} /> 1. Executive Answers
          </button>
          <button 
            className={`tab-btn ${activeTab === 'matrix' ? 'active' : ''}`}
            onClick={() => setActiveTab('matrix')}
          >
            <Table2 size={17} /> 2. Skills Impact Matrix
          </button>
          <button 
            className={`tab-btn ${activeTab === 'tester' ? 'active' : ''}`}
            onClick={() => setActiveTab('tester')}
          >
            <PlayCircle size={17} /> 3. Live Evaluator Tester
          </button>
        </nav>
      </header>

      {/* Main Workspace Container */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1300px', margin: '0 auto', width: '100%' }}>
        {activeTab === 'dashboard' && <Dashboard onSelectExplain={(id) => setExplainId(id)} />}
        {activeTab === 'matrix' && <Matrix onSelectExplain={(id) => setExplainId(id)} />}
        {activeTab === 'tester' && <Tester onSelectExplain={(id) => setExplainId(id)} />}
      </main>

      {/* Explainability Modal */}
      {explainId && (
        <Explain recordId={explainId} onClose={() => setExplainId(null)} />
      )}

      {/* Footer with accurate ESCO description */}
      <footer style={{ borderTop: '1px solid #e2e8f0', padding: '1.2rem 2rem', textAlign: 'center', fontSize: '0.8rem', color: '#64748b', background: '#ffffff' }}>
        MODUS Enterprise AI Build Challenge • Powered by ESCO Web API (with fallback catalog for offline resilience), PostgreSQL & Meta Llama 3 LLM
      </footer>

    </div>
  );
}
