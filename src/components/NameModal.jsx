import React, { useState } from 'react';
import { User, ArrowRight } from 'lucide-react';
import { setUserName, logNameSubmitted } from '../services/tracker';

export default function NameModal({ isOpen, onSubmitName }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Enter your player name first!');
      return;
    }
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setUserName(trimmed);
    logNameSubmitted(trimmed);
    if (onSubmitName) {
      onSubmitName(trimmed);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card pixel-grass-top" style={{ maxWidth: '440px', padding: '2rem 1.8rem' }}>
        <div style={{
          width: '56px',
          height: '56px',
          background: 'linear-gradient(180deg, #4ade80 0%, #4ade80 34%, #784824 34%, #5c361a 100%)',
          border: '3px solid #090b10',
          boxShadow: '4px 4px 0 #090b10',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem auto'
        }}>
          <User size={28} color="#fff" />
        </div>

        <h2 className="pixel-title" style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.6rem' }}>
          PLAYER SPAWN
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.3rem' }}>
          Enter your name to tag your XP, quests & scorecard!
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder="Your Name (e.g. Roshan)..."
            autoFocus
            className="form-input"
            style={{
              textAlign: 'center',
              fontSize: '1rem',
              padding: '0.8rem 1rem',
              borderColor: error ? 'var(--fail)' : 'var(--border-color)'
            }}
          />

          {error && (
            <div className="pixel-font" style={{ fontSize: '0.78rem', color: 'var(--fail)' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-emerald"
            style={{ padding: '0.8rem', fontSize: '0.88rem', justifyContent: 'center' }}
          >
            ENTER QUEST ARENA <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
