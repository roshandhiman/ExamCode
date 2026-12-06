import React from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, Award, CheckCircle2, AlertCircle, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { getPracticePapers, getUserProgress, resetAllProgress, getActivePaperId } from '../data/questions';

export default function ScorecardModal({ onClose }) {
  const navigate = useNavigate();
  const papers = getPracticePapers();
  const activeId = getActivePaperId();
  const paper = papers.find(p => p.id === activeId) || papers[0];
  const progress = getUserProgress();

  let totalEarned = 0;
  let fullSolvedCount = 0;
  let partialSolvedCount = 0;
  let unattemptedCount = 0;

  paper.questions.forEach(q => {
    const p = progress[q.id];
    if (p) {
      totalEarned += (p.marksEarned || 0);
      if (p.status === 'passed') fullSolvedCount++;
      else if (p.status === 'partial') partialSolvedCount++;
      else unattemptedCount++;
    } else {
      unattemptedCount++;
    }
  });

  const percentage = paper.totalMarks > 0 ? Math.round((totalEarned / paper.totalMarks) * 100) : 0;

  let grade = 'C';
  let gradeBadge = 'Keep Grinding';
  let gradeColor = 'var(--fail)';

  if (percentage >= 85) {
    grade = 'S+';
    gradeBadge = 'Netherite Tier • Exam Ready!';
    gradeColor = 'var(--emerald)';
  } else if (percentage >= 70) {
    grade = 'A';
    gradeBadge = 'Diamond Tier • Strong Hold';
    gradeColor = 'var(--diamond)';
  } else if (percentage >= 50) {
    grade = 'B';
    gradeBadge = 'Gold Tier • Check Edge Cases';
    gradeColor = 'var(--accent-primary)';
  } else if (percentage >= 35) {
    grade = 'C';
    gradeBadge = 'Stone Tier • Keep Practicing';
    gradeColor = '#f59e0b';
  }

  const handleReset = () => {
    if (window.confirm("Reset all saved quest progress? Submitted code and scores will be cleared.")) {
      resetAllProgress();
      window.location.reload();
    }
  };

  const goToQuestion = (qId) => {
    onClose();
    navigate(`/problem/${qId}`);
  };

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card pixel-grass-top scorecard-modal"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: '860px', width: '94%', maxHeight: '90vh', overflowY: 'auto', textAlign: 'left', padding: '1.6rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.9rem', marginBottom: '1.2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.25rem' }}>
              <Award size={20} color="var(--accent-primary)" />
              <h2 className="pixel-font" style={{ fontSize: '1.15rem', fontWeight: '700' }}>
                {paper.title} — SCORECARD
              </h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{paper.subtitle}</p>
          </div>
          <button className="btn" onClick={onClose} style={{ padding: '0.3rem 0.55rem' }}>
            <X size={16} />
          </button>
        </div>

        {/* Hero Score Card */}
        <div className="pixel-box" style={{
          background: '#11141d',
          borderColor: 'var(--accent-primary)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.2rem'
        }}>
          <div style={{ flex: 1, minWidth: '220px' }}>
            <span className="pixel-font" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              XP EARNED
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
              <span className="pixel-font" style={{ fontSize: '2.1rem', fontWeight: '700', color: 'var(--accent-primary)', lineHeight: 1 }}>
                {totalEarned}
              </span>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {paper.totalMarks} XP</span>
              <span className="pixel-font" style={{
                marginLeft: '0.5rem',
                backgroundColor: '#252c42',
                border: '1px solid var(--border-color)',
                padding: '0.15rem 0.5rem',
                fontSize: '0.82rem',
                color: 'var(--emerald)'
              }}>
                {percentage}%
              </span>
            </div>
            <div className="xp-bar-track">
              <div className="xp-bar-fill" style={{ width: `${percentage}%` }} />
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className="pixel-font" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>RANK</div>
            <div className="pixel-font" style={{ fontSize: '1.7rem', fontWeight: '700', color: gradeColor }}>
              TIER {grade}
            </div>
            <div style={{ fontSize: '0.82rem', color: gradeColor, fontWeight: '600' }}>{gradeBadge}</div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.8rem', marginBottom: '1.3rem' }}>
          <div className="pixel-box" style={{ padding: '0.8rem', textAlign: 'center' }}>
            <div className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>TOTAL QUESTS</div>
            <div className="pixel-font" style={{ fontSize: '1.4rem', fontWeight: '700', marginTop: '0.2rem' }}>{paper.questions.length}</div>
          </div>
          <div className="pixel-box" style={{ padding: '0.8rem', textAlign: 'center', borderColor: 'var(--emerald)' }}>
            <div className="pixel-font" style={{ color: 'var(--emerald)', fontSize: '0.68rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <CheckCircle2 size={13} /> CLEARED
            </div>
            <div className="pixel-font" style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--emerald)', marginTop: '0.2rem' }}>{fullSolvedCount}</div>
          </div>
          <div className="pixel-box" style={{ padding: '0.8rem', textAlign: 'center', borderColor: 'var(--accent-primary)' }}>
            <div className="pixel-font" style={{ color: 'var(--accent-primary)', fontSize: '0.68rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <AlertCircle size={13} /> PARTIAL
            </div>
            <div className="pixel-font" style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--accent-primary)', marginTop: '0.2rem' }}>{partialSolvedCount}</div>
          </div>
          <div className="pixel-box" style={{ padding: '0.8rem', textAlign: 'center' }}>
            <div className="pixel-font" style={{ color: 'var(--text-muted)', fontSize: '0.68rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <HelpCircle size={13} /> PENDING
            </div>
            <div className="pixel-font" style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{unattemptedCount}</div>
          </div>
        </div>

        {/* Question Breakdown Table */}
        <h3 className="pixel-font" style={{ fontSize: '0.88rem', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>
          QUEST BREAKDOWN
        </h3>
        <div style={{ border: '2px solid var(--border-color)', overflowX: 'auto', marginBottom: '1.3rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr className="pixel-font" style={{ background: '#11141d', borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                <th style={{ padding: '0.65rem 0.8rem' }}>Q#</th>
                <th style={{ padding: '0.65rem 0.8rem' }}>QUEST</th>
                <th style={{ padding: '0.65rem 0.8rem' }}>TOPIC</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'center' }}>TESTS</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'center' }}>XP</th>
                <th style={{ padding: '0.65rem 0.8rem', textAlign: 'right' }}>GO</th>
              </tr>
            </thead>
            <tbody>
              {paper.questions.map(q => {
                const p = progress[q.id];
                const marksEarned = p ? p.marksEarned : 0;
                const status = p ? p.status : 'unattempted';
                const passedCount = p ? p.passedCount : 0;
                const totalCount = q.testcases ? q.testcases.length : 1;

                return (
                  <tr
                    key={q.id}
                    style={{
                      borderBottom: '1px solid var(--border-color)',
                      backgroundColor: status === 'passed' ? 'rgba(56, 217, 85, 0.05)' : 'transparent'
                    }}
                  >
                    <td className="pixel-font" style={{ padding: '0.6rem 0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                      {q.number}
                    </td>
                    <td style={{ padding: '0.6rem 0.8rem', fontWeight: '600' }}>{q.title}</td>
                    <td style={{ padding: '0.6rem 0.8rem' }}>
                      <span className="pixel-font" style={{ background: '#11141d', border: '1px solid var(--border-color)', padding: '0.15rem 0.4rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                        {q.category}
                      </span>
                    </td>
                    <td className="pixel-font" style={{ padding: '0.6rem 0.8rem', textAlign: 'center', fontSize: '0.76rem', color: status === 'passed' ? 'var(--emerald)' : 'var(--text-muted)' }}>
                      {p ? `${passedCount}/${totalCount}` : '—'}
                    </td>
                    <td className="pixel-font" style={{ padding: '0.6rem 0.8rem', textAlign: 'center', fontWeight: '700', fontSize: '0.78rem', color: status === 'passed' ? 'var(--emerald)' : (status === 'partial' ? 'var(--accent-primary)' : 'var(--text-muted)') }}>
                      {marksEarned}/{q.marks}
                    </td>
                    <td style={{ padding: '0.6rem 0.8rem', textAlign: 'right' }}>
                      <button onClick={() => goToQuestion(q.id)} className="btn" style={{ padding: '0.25rem 0.55rem', fontSize: '0.68rem' }}>
                        {status === 'passed' ? 'REVIEW' : 'PLAY'} <ArrowRight size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid var(--border-color)', paddingTop: '1rem', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button onClick={handleReset} className="btn" style={{ color: 'var(--fail)', borderColor: 'var(--fail)', fontSize: '0.74rem' }}>
            <RotateCcw size={13} /> RESET PROGRESS
          </button>
          <button onClick={onClose} className="btn btn-primary" style={{ minWidth: '130px', justifyContent: 'center' }}>
            CLOSE
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
