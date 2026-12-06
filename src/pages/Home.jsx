import React, { Fragment, useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award, CheckCircle, AlertTriangle, ArrowRight,
  Search, Grid, Code2, HelpCircle, Zap
} from 'lucide-react';
import { featuredPaperId } from '../data/listSetMapPaper';
import { getVisiblePapers, getUserProgress, getActivePaperId, setActivePaperId } from '../data/questions';

export default function Home({ onOpenScorecard }) {
  const navigate = useNavigate();
  const papers = getVisiblePapers();
  const [activePaperId, setActivePaperIdState] = useState(getActivePaperId());
  const [progress, setProgress] = useState(getUserProgress());
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all'); // all | mcq | coding | unsolved | cleared
  const [searchQuery, setSearchQuery] = useState('');
  const [showMinimap, setShowMinimap] = useState(true);

  const currentPaper = papers.find(p => p.id === activePaperId) || papers[0];
  const isFeatured = currentPaper.id === featuredPaperId;

  useEffect(() => {
    const handleStorage = () => {
      setProgress(getUserProgress());
      setActivePaperIdState(getActivePaperId());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleSwitchPaper = (id) => {
    setActivePaperId(id);
    setActivePaperIdState(id);
    setSelectedCategory('All');
    setTypeFilter('all');
    setSearchQuery('');
    window.dispatchEvent(new Event('storage'));
  };

  let totalEarned = 0;
  let fullSolved = 0;
  let partialSolved = 0;
  let mcqCount = 0;
  let codingCount = 0;

  currentPaper.questions.forEach(q => {
    if (q.type === 'mcq') mcqCount++;
    else codingCount++;
    const p = progress[q.id];
    if (p) {
      totalEarned += (p.marksEarned || 0);
      if (p.status === 'passed') fullSolved++;
      else if (p.status === 'partial') partialSolved++;
    }
  });

  const categories = useMemo(
    () => ['All', ...new Set(currentPaper.questions.map(q => q.category))],
    [currentPaper]
  );

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return currentPaper.questions.filter(q => {
      if (selectedCategory !== 'All' && q.category !== selectedCategory) return false;
      if (typeFilter === 'mcq' && q.type !== 'mcq') return false;
      if (typeFilter === 'coding' && q.type === 'mcq') return false;
      const st = progress[q.id]?.status;
      if (typeFilter === 'unsolved' && st === 'passed') return false;
      if (typeFilter === 'cleared' && st !== 'passed') return false;
      if (qLower) {
        const hay = `${q.number} ${q.title} ${q.category} ${q.concept} ${q.tagline}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [currentPaper, selectedCategory, typeFilter, searchQuery, progress]);

  const percentage = currentPaper.totalMarks > 0
    ? Math.round((totalEarned / currentPaper.totalMarks) * 100)
    : 0;

  return (
    <div className="container" style={{ flex: 1, paddingBottom: '3.5rem' }}>
      {/* World / Paper Selector Strip */}
      {papers.length > 1 && <div style={{
        display: 'flex',
        gap: '0.65rem',
        marginBottom: '1rem',
        overflowX: 'auto',
        paddingBottom: '0.35rem'
      }}>
        {papers.map((p) => {
          const isActive = p.id === currentPaper.id;
          let pEarned = 0;
          let pSolved = 0;
          p.questions.forEach(q => {
            const prog = progress[q.id];
            if (prog) {
              pEarned += (prog.marksEarned || 0);
              if (prog.status === 'passed') pSolved++;
            }
          });
          const pPct = p.questions.length ? Math.round((pSolved / p.questions.length) * 100) : 0;

          return (
            <button
              key={p.id}
              onClick={() => handleSwitchPaper(p.id)}
              style={{
                background: isActive ? '#22283c' : 'var(--bg-card)',
                border: isActive ? '2px solid var(--emerald)' : '2px solid var(--border-color)',
                borderTop: isActive ? '4px solid var(--emerald)' : '2px solid var(--border-color)',
                padding: '0.65rem 0.9rem',
                cursor: 'pointer',
                textAlign: 'left',
                minWidth: '215px',
                flexShrink: 0,
                boxShadow: isActive ? '4px 4px 0 #080a0f' : '2px 2px 0 #080a0f',
                transition: 'transform 0.08s ease'
              }}
            >
              <div className="pixel-font" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem', fontSize: '0.68rem' }}>
                <span style={{ color: isActive ? 'var(--emerald)' : 'var(--accent-primary)', fontWeight: '700' }}>
                  {p.day}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {pSolved}/{p.questions.length}
                </span>
              </div>
              <div style={{ fontWeight: '700', fontSize: '0.92rem', color: isActive ? '#fff' : 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '210px' }}>
                {p.title}
              </div>
              <div className="xp-bar-track" style={{ height: '6px', marginTop: '0.4rem', borderWidth: '1px' }}>
                <div className="xp-bar-fill" style={{ width: `${pPct}%` }} />
              </div>
              <div className="pixel-font" style={{ fontSize: '0.68rem', color: 'var(--accent-primary)', fontWeight: '700', marginTop: '0.25rem' }}>
                {pEarned}/{p.totalMarks} XP
              </div>
            </button>
          );
        })}
      </div>}

      {/* Hero Quest Banner */}
      <div className="pixel-box pixel-grass-top" style={{ marginBottom: '1.2rem', padding: '1.4rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem', flexWrap: 'wrap' }}>
              <span className="pixel-font" style={{
                background: 'rgba(56, 217, 85, 0.16)',
                color: 'var(--emerald)',
                border: '1px solid var(--emerald)',
                fontWeight: '700',
                padding: '0.15rem 0.5rem',
                fontSize: '0.72rem'
              }}>
                {currentPaper.day}
              </span>
              <span className="pixel-font" style={{
                background: 'rgba(251, 191, 36, 0.14)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--accent-primary)',
                fontWeight: '700',
                padding: '0.15rem 0.5rem',
                fontSize: '0.72rem'
              }}>
                {mcqCount ? `${mcqCount} MCQ • ${codingCount} CODE` : `${codingCount} CODING QUESTIONS`}
              </span>
              <span className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                {currentPaper.examDate}
              </span>
            </div>

            <h1 className="pixel-title" style={{ fontSize: '1.35rem', marginBottom: '0.45rem', color: '#fff' }}>
              {currentPaper.title}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '760px' }}>
              {currentPaper.subtitle}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {currentPaper.questions[0] && (
              <button
                onClick={() => {
                  const firstUnsolved = currentPaper.questions.find(q => progress[q.id]?.status !== 'passed') || currentPaper.questions[0];
                  navigate(`/problem/${firstUnsolved.id}`);
                }}
                className="btn btn-emerald"
                style={{ padding: '0.65rem 1.1rem', fontSize: '0.82rem' }}
              >
                <Zap size={15} /> {fullSolved > 0 ? 'Continue Quest' : 'Start Test'}
              </button>
            )}
            <button
              onClick={onOpenScorecard}
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.1rem', fontSize: '0.82rem' }}
            >
              <Award size={15} /> Scorecard
            </button>
          </div>
        </div>

        {/* Live XP Ribbon */}
        <div style={{
          marginTop: '1.1rem',
          paddingTop: '0.9rem',
          borderTop: '2px solid var(--border-color)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '1rem',
          alignItems: 'center'
        }}>
          <div>
            <div className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>{isFeatured ? 'MARKS' : 'PAPER XP'}</div>
            <div className="pixel-font" style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-primary)' }}>
              {totalEarned} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ {currentPaper.totalMarks}</span>
            </div>
          </div>

          <div>
            <div className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>QUESTS CLEARED</div>
            <div className="pixel-font" style={{ fontSize: '1.25rem', fontWeight: '700', color: fullSolved > 0 ? 'var(--emerald)' : '#fff' }}>
              {fullSolved} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ {currentPaper.questions.length}</span>
              {partialSolved > 0 && <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', marginLeft: '0.4rem' }}>({partialSolved} partial)</span>}
            </div>
          </div>

          <div className="paper-progress">
            <div className="pixel-font" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              <span>COMPLETION PROGRESS</span>
              <span style={{ color: 'var(--emerald)' }}>{percentage}%</span>
            </div>
            <div className="xp-bar-track">
              <div className="xp-bar-fill" style={{ width: `${percentage}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Compact Quest Minimap (1-Click Jump to any Q#) */}
      <div className="pixel-box" style={{ padding: '0.85rem 1rem', marginBottom: '1rem', background: '#151926' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: showMinimap ? '0.65rem' : 0 }}>
          <span className="pixel-font" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Grid size={14} color="var(--emerald)" /> QUICK QUEST MAP ({currentPaper.questions.length} SLOTS)
          </span>
          <button
            onClick={() => setShowMinimap(!showMinimap)}
            className="btn"
            style={{ padding: '0.2rem 0.55rem', fontSize: '0.66rem' }}
          >
            {showMinimap ? 'HIDE MAP' : 'SHOW MAP'}
          </button>
        </div>

        {showMinimap && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {currentPaper.questions.map((q) => {
              const st = progress[q.id]?.status;
              let bg = '#1b2030';
              let border = '#36415c';
              let color = 'var(--text-secondary)';
              if (st === 'passed') {
                bg = 'rgba(56, 217, 85, 0.22)';
                border = 'var(--emerald)';
                color = 'var(--emerald)';
              } else if (st === 'partial') {
                bg = 'rgba(251, 191, 36, 0.2)';
                border = 'var(--accent-primary)';
                color = 'var(--accent-primary)';
              } else if (st === 'failed') {
                bg = 'rgba(239, 68, 68, 0.18)';
                border = 'var(--fail)';
                color = 'var(--fail)';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => navigate(`/problem/${q.id}`)}
                  className="pixel-font"
                  title={`${q.number}: ${q.title} (${q.type === 'mcq' ? 'MCQ' : 'Code'} • ${q.marks}M)`}
                  style={{
                    minWidth: '38px',
                    height: '30px',
                    padding: '0 0.35rem',
                    backgroundColor: bg,
                    border: `2px solid ${border}`,
                    color,
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px'
                  }}
                >
                  {q.number.replace('Q', '')}
                  {q.type !== 'mcq' && <span style={{ fontSize: '0.55rem', color: 'var(--diamond)' }}>★</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fast Filter, Type & Search Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          {/* Type Filters */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: `All (${currentPaper.questions.length})` },
              ...(mcqCount ? [
                { id: 'mcq', label: `MCQ (${mcqCount})` },
                { id: 'coding', label: `Coding (${codingCount})` }
              ] : []),
              { id: 'unsolved', label: 'Pending' },
              { id: 'cleared', label: `Cleared (${fullSolved})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setTypeFilter(tab.id)}
                className={`btn ${typeFilter === tab.id ? 'btn-emerald' : ''}`}
                style={{ padding: '0.35rem 0.7rem', fontSize: '0.72rem' }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '230px', flex: '0 1 280px' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search HashMap, TreeSet, Q12..."
              className="form-input"
              style={{ width: '100%', padding: '0.42rem 0.75rem 0.42rem 2rem', fontSize: '0.85rem' }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : ''}`}
              style={{ padding: '0.28rem 0.65rem', fontSize: '0.7rem' }}
            >
              {cat}
            </button>
          ))}
          <span className="pixel-font" style={{ marginLeft: 'auto', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {filteredQuestions.length}/{currentPaper.questions.length} SHOWN
          </span>
        </div>
      </div>

      {/* Fast Pixel Question List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {filteredQuestions.length === 0 ? (
          <div className="pixel-box" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
            No questions match this filter. Try resetting your filter or search!
          </div>
        ) : filteredQuestions.map((q, index) => {
          const userState = progress[q.id];
          const isPassed = userState && userState.status === 'passed';
          const isPartial = userState && userState.status === 'partial';
          const marks = userState ? userState.marksEarned : 0;
          const isMcq = q.type === 'mcq';

          const startsSection = isFeatured
            && q.category !== filteredQuestions[index - 1]?.category;
          return (
            <Fragment key={q.id}>
              {startsSection && <h2 className="paper-section-title">{q.category}</h2>}
              <div
                className="question-row"
                onClick={() => navigate(`/problem/${q.id}`)}
                style={{
                  display: 'grid',
                  alignItems: 'center',
                  gap: '1rem',
                  cursor: 'pointer',
                  padding: '0.85rem 1.1rem',
                  borderLeft: isPassed
                    ? '5px solid var(--emerald)'
                    : (isPartial ? '5px solid var(--accent-primary)' : '5px solid var(--border-color)')
                }}
              >
                {/* Q# & XP */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem' }}>
                  <span className="pixel-font" style={{
                    fontWeight: '700',
                    fontSize: '1.05rem',
                    color: isPassed ? 'var(--emerald)' : 'var(--text-primary)'
                  }}>
                    {q.number}
                  </span>
                  <span className="pixel-font" style={{
                    fontSize: '0.65rem',
                    color: q.marks >= 10 ? 'var(--fail)' : 'var(--accent-primary)',
                    fontWeight: '700',
                    background: '#0d1018',
                    border: '1px solid var(--border-color)',
                    padding: '0.1rem 0.35rem'
                  }}>
                    {isFeatured ? `${q.marks} marks` : `+${q.marks} XP`}
                  </span>
                </div>

                {/* Title & Meta */}
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
                    <span className="pixel-font" style={{
                      fontSize: '0.65rem',
                      padding: '0.12rem 0.4rem',
                      border: `1px solid ${isMcq ? 'var(--accent-primary)' : 'var(--diamond)'}`,
                      color: isMcq ? 'var(--accent-primary)' : 'var(--diamond)',
                      background: '#0d1018',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem'
                    }}>
                      {isMcq ? <HelpCircle size={11} /> : <Code2 size={11} />}
                      {isMcq ? 'MCQ' : 'CODE'}
                    </span>

                    <h3 style={{ fontSize: '1.02rem', fontWeight: '700', color: '#fff' }}>
                      {q.title}
                    </h3>

                    <span className={`difficulty ${q.difficulty.toLowerCase()}`}>
                      {q.difficulty}
                    </span>

                    <span className="pixel-font" style={{
                      fontSize: '0.66rem',
                      background: '#11141d',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                      padding: '0.1rem 0.4rem'
                    }}>
                      {q.category}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {q.tagline}
                  </div>
                </div>

                {/* Status */}
                <div style={{ textAlign: 'right', minWidth: '105px' }}>
                  {isPassed ? (
                    <div className="pixel-font" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--emerald)', justifyContent: 'flex-end', fontWeight: '700', fontSize: '0.78rem' }}>
                      <CheckCircle size={14} /> {marks}/{q.marks}
                    </div>
                  ) : isPartial ? (
                    <div className="pixel-font" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent-primary)', justifyContent: 'flex-end', fontWeight: '700', fontSize: '0.78rem' }}>
                      <AlertTriangle size={14} /> {marks}/{q.marks}
                    </div>
                  ) : (
                    <div className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      {isMcq ? '1 CHOICE' : `${q.testcases?.length || 0} TESTS`}
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div>
                  <button
                    className={`btn ${isPassed ? '' : 'btn-primary'}`}
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.72rem', whiteSpace: 'nowrap' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/problem/${q.id}`);
                    }}
                  >
                    {isPassed ? 'REVIEW' : 'PLAY'} <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
