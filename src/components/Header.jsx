import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Award, Layers, Settings, CheckCircle2, ChevronDown, Lock, BookOpen, Sword } from 'lucide-react';
import { getVisiblePapers, getPracticePapers, getUserProgress, getActivePaperId, setActivePaperId } from '../data/questions';
import { getPlayerStats } from '../utils/gamify';

export default function Header({ onOpenScorecard, onLockSite, userName }) {
  const navigate = useNavigate();
  const location = useLocation();
  const papers = getPracticePapers();
  const visiblePapers = getVisiblePapers(papers);
  const [activeId, setActiveId] = useState(getActivePaperId());
  const [progress, setProgress] = useState(getUserProgress());

  const currentPaper = papers.find(p => p.id === activeId) || papers[0];

  useEffect(() => {
    const updateProgress = () => {
      setProgress(getUserProgress());
      setActiveId(getActivePaperId());
    };
    window.addEventListener('storage', updateProgress);
    updateProgress();
    return () => window.removeEventListener('storage', updateProgress);
  }, [location]);

  const handlePaperChange = (e) => {
    const newId = e.target.value;
    setActivePaperId(newId);
    setActiveId(newId);
    navigate('/');
    window.dispatchEvent(new Event('storage'));
  };

  let totalEarned = 0;
  let fullSolvedCount = 0;
  currentPaper.questions.forEach(q => {
    const p = progress[q.id];
    if (p) {
      totalEarned += (p.marksEarned || 0);
      if (p.status === 'passed') fullSolvedCount++;
    }
  });

  const stats = getPlayerStats(papers, progress);

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/" className="header-logo">
          {/* Pixel Grass/Emerald Block Icon */}
          <div style={{
            width: '32px',
            height: '32px',
            background: 'linear-gradient(180deg, #4ade80 0%, #4ade80 32%, #784824 32%, #5c361a 100%)',
            border: '2px solid #090b10',
            boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.28), 2px 2px 0 #090b10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sword size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <span className="pixel-font" style={{ fontSize: '1.1rem', fontWeight: '700' }}>
            exam<span style={{ color: 'var(--emerald)' }}>CODE</span>
          </span>
        </Link>

        {/* Paper Switcher Inventory Slot */}
        {visiblePapers.length > 1 && <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <select
            aria-label="Active paper"
            value={activeId}
            onChange={handlePaperChange}
            className="pixel-font"
            style={{
              backgroundColor: '#0d1018',
              color: 'var(--accent-primary)',
              border: '2px solid var(--border-color)',
              padding: '0.42rem 2rem 0.42rem 0.75rem',
              fontSize: '0.78rem',
              fontWeight: '700',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              boxShadow: '2px 2px 0 #080a0f'
            }}
          >
            {visiblePapers.map(p => (
              <option key={p.id} value={p.id}>
                [{p.day}] {p.title}
              </option>
            ))}
          </select>
          <ChevronDown size={14} style={{ position: 'absolute', right: '8px', pointerEvents: 'none', color: 'var(--text-muted)' }} />
        </div>}
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Gamified Player Level & XP HUD */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            backgroundColor: '#0d1018',
            border: '2px solid var(--border-color)',
            padding: '0.3rem 0.65rem',
            boxShadow: '2px 2px 0 #080a0f'
          }}
          title={`${stats.totalXp} Total XP across all worlds • ${stats.totalSolved}/${stats.totalQuestions} Quests Cleared`}
        >
          <span style={{ fontSize: '0.95rem' }}>{stats.rankIcon}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '92px' }}>
            <div className="pixel-font" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: stats.rankColor, fontWeight: '700' }}>
              <span>LV.{stats.level}</span>
              <span style={{ color: 'var(--emerald)' }}>{stats.totalXp} XP</span>
            </div>
            <div className="xp-bar-track" style={{ height: '7px', borderWidth: '1px' }}>
              <div className="xp-bar-fill" style={{ width: `${stats.xpPercent}%` }} />
            </div>
          </div>
        </div>

        {/* Student Name Tag */}
        {userName && (
          <div className="pixel-font" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.74rem',
            fontWeight: '700',
            color: '#fff',
            backgroundColor: '#22283c',
            border: '2px solid var(--border-color)',
            padding: '0.38rem 0.65rem',
            boxShadow: '2px 2px 0 #080a0f'
          }}>
            <span style={{ color: 'var(--diamond)' }}>■</span> {userName}
          </div>
        )}

        {/* Current Paper Score Pill */}
        <div
          onClick={onOpenScorecard}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#0d1018',
            border: '2px solid var(--accent-primary)',
            padding: '0.35rem 0.7rem',
            cursor: 'pointer',
            boxShadow: '2px 2px 0 #080a0f'
          }}
          title="Open Paper Scorecard"
        >
          <Award size={15} color="var(--accent-primary)" />
          <span className="pixel-font" style={{ fontWeight: '700', color: 'var(--accent-primary)', fontSize: '0.78rem' }}>
            {totalEarned}/{currentPaper.totalMarks}
          </span>
          <span className="pixel-font" style={{
            fontSize: '0.68rem',
            backgroundColor: fullSolvedCount === currentPaper.questions.length ? 'var(--emerald)' : '#252c42',
            color: fullSolvedCount === currentPaper.questions.length ? '#04240d' : 'var(--text-secondary)',
            padding: '0.1rem 0.35rem',
            fontWeight: '700'
          }}>
            {fullSolvedCount}/{currentPaper.questions.length}
          </span>
        </div>

        <Link
          to="/oop-notes"
          className="btn"
          style={{
            padding: '0.4rem 0.7rem',
            fontSize: '0.74rem',
            borderColor: 'var(--diamond)',
            color: 'var(--diamond)'
          }}
          title="Java OOP & Exam Notes"
        >
          <BookOpen size={14} /> Notes
        </Link>

        <button
          onClick={onOpenScorecard}
          className="btn btn-emerald"
          style={{ padding: '0.4rem 0.75rem', fontSize: '0.74rem' }}
        >
          <CheckCircle2 size={14} /> Scorecard
        </button>

        <Link to="/settings" className="btn"><Settings size={15} /> Settings</Link>

        <Link to="/admin" className="btn" title="Paper Manager" style={{ padding: '0.42rem' }}>
          <Layers size={15} />
        </Link>

        {onLockSite && (
          <button
            onClick={onLockSite}
            className="btn"
            title="Lock Portal"
            style={{ padding: '0.42rem', color: 'var(--accent-primary)' }}
          >
            <Lock size={15} />
          </button>
        )}
      </div>
    </header>
  );
}
