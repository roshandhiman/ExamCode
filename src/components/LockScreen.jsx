import React, { useState } from 'react';
import { Lock, KeyRound, Eye, EyeOff, ShieldAlert, Loader, Sword, RefreshCw } from 'lucide-react';
import { authenticatePassword, SESSION_TOKEN_KEY } from '../services/security';

const MEMES = [
  {
    title: "Bro trying to Inspect Element",
    url: "https://media.giphy.com/media/LmN8OYiY4m0X85K0Zz/giphy.gif",
    caption: "0 passwords in client JS. Try again hacker!"
  },
  {
    title: "Nice Try Munna!",
    url: "https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif",
    caption: "Serverless HMAC-SHA256 vault is locked tight."
  },
  {
    title: "Doge Guarding the Chest",
    url: "https://media.giphy.com/media/YQitE4YNQNahy/giphy.gif",
    caption: "Much security. Very encrypted. Wow."
  }
];

const TROLL_MESSAGES = [
  "Wrong key! Try again.",
  "Vault stays locked — ask Roshan for the passcode!",
  "Access denied! Check your password.",
  "Nice try, Redstone trap activated!"
];

export default function LockScreen({ onUnlock, onBlockDetected }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(0);
  const [memeIndex, setMemeIndex] = useState(0);
  const [shake, setShake] = useState(false);

  const nextMeme = () => setMemeIndex((prev) => (prev + 1) % MEMES.length);

  const handleLogin = async (e) => {
    e.preventDefault();

    const now = Date.now();
    if (lockoutUntil > now) {
      const waitSec = Math.ceil((lockoutUntil - now) / 1000);
      setError(true);
      setErrorMessage(`Cooldown active! Wait ${waitSec}s.`);
      return;
    }

    if (!password.trim()) {
      setError(true);
      setErrorMessage('Enter the vault password first!');
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const result = await authenticatePassword(password.trim());
      if (result.blocked && onBlockDetected) {
        onBlockDetected(result);
        return;
      }

      if (result.success && result.token) {
        sessionStorage.setItem(SESSION_TOKEN_KEY, result.token);
        setAttempts(0);
        onUnlock(result.token);
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        setError(true);
        setShake(true);
        setTimeout(() => setShake(false), 400);
        setMemeIndex(1);

        const troll = TROLL_MESSAGES[Math.floor(Math.random() * TROLL_MESSAGES.length)];
        if (result.error && (result.error.includes('configured') || result.error.includes('service'))) {
          setErrorMessage(result.error);
        } else if (nextAttempts >= 5) {
          setLockoutUntil(Date.now() + 30000);
          setErrorMessage(`5 Failed Attempts! Vault cooldown 30s.`);
        } else {
          setErrorMessage(`${result.error || troll} (Attempt ${nextAttempts})`);
        }
      }
    } catch (err) {
      setError(true);
      setErrorMessage(err?.message || 'Authentication error. Try again!');
    } finally {
      setLoading(false);
    }
  };

  const currentMeme = MEMES[memeIndex];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 99999,
      backgroundColor: '#0e111a',
      backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      backgroundSize: '24px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflowY: 'auto'
    }}>
      <div className="modal-card pixel-grass-top" style={{
        maxWidth: '460px',
        padding: '1.8rem',
        transform: shake ? 'translateX(-6px)' : 'none',
        transition: 'transform 0.08s ease'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            background: 'linear-gradient(180deg, #4ade80 0%, #4ade80 34%, #784824 34%, #5c361a 100%)',
            border: '2px solid #090b10',
            boxShadow: '3px 3px 0 #090b10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sword size={20} color="#fff" />
          </div>
          <span className="pixel-title" style={{ fontSize: '1.15rem' }}>
            exam<span style={{ color: 'var(--emerald)' }}>CODE</span>
          </span>
        </div>

        <div style={{
          background: '#0d1018',
          border: '2px solid var(--border-color)',
          padding: '0.75rem',
          marginBottom: '1.1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <span className="pixel-font" style={{ fontSize: '0.68rem', color: 'var(--accent-primary)', fontWeight: '700' }}>
              OBSIDIAN VAULT GATE
            </span>
            <button type="button" onClick={nextMeme} className="btn" style={{ padding: '0.2rem 0.45rem', fontSize: '0.65rem' }}>
              <RefreshCw size={11} /> {memeIndex + 1}/{MEMES.length}
            </button>
          </div>
          <div style={{ width: '100%', height: '140px', backgroundColor: '#000', overflow: 'hidden', border: '2px solid #252c42', marginBottom: '0.45rem' }}>
            <img src={currentMeme.url} alt={currentMeme.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="pixel-font" style={{ fontSize: '0.76rem', color: '#fff' }}>{currentMeme.title}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentMeme.caption}</div>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex' }}>
              <KeyRound size={16} />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Enter Portal Passcode..."
              autoFocus
              disabled={loading}
              className="form-input"
              style={{
                width: '100%',
                padding: '0.75rem 2.6rem',
                borderColor: error ? 'var(--fail)' : 'var(--border-color)'
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', padding: '4px' }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <div className="pixel-font" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              color: 'var(--fail)', fontSize: '0.74rem', backgroundColor: 'rgba(239, 68, 68, 0.12)',
              border: '2px solid var(--fail)', padding: '0.5rem 0.7rem'
            }}>
              <ShieldAlert size={15} />
              <span>{errorMessage}</span>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-emerald" style={{ padding: '0.78rem', fontSize: '0.85rem', justifyContent: 'center' }}>
            {loading ? <Loader size={16} className="spinner" /> : <Lock size={16} />}
            {loading ? 'VERIFYING...' : 'UNLOCK ARENA'}
          </button>
        </form>
      </div>
    </div>
  );
}
