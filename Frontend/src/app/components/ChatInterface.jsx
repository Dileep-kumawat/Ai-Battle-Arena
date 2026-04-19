import React, { useState, useRef, useEffect } from 'react';
import UserMessage from './UserMessage';
import ArenaResponse from './ArenaResponse';

const API_URL = 'http://localhost:3000/api/chat';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const problem = inputValue.trim();
    setInputValue('');
    setIsLoading(true);
    setError(null);

    const pendingId = Date.now();
    setMessages(prev => [...prev, { id: pendingId, problem, pending: true }]);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Server error: ${res.status}`);
      }

      const data = await res.json();

      setMessages(prev =>
        prev.map(msg =>
          msg.id === pendingId
            ? { id: pendingId, problem, solution_1: data.solution_1, solution_2: data.solution_2, judge: data.judge }
            : msg
        )
      );
    } catch (err) {
      setError(err.message || 'Connection failed. Is the backend running on :3000?');
      setMessages(prev => prev.filter(m => m.id !== pendingId));
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) handleSend(e);
  };

  const isEmpty = messages.length === 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>

      {/* Grid background */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      {/* Ambient blobs */}
      <div style={{ position: 'absolute', top: '-5%', left: '15%', width: 600, height: 500, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '5%', right: '5%', width: 400, height: 320, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(6,182,212,0.05) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {/* HEADER */}
      <header style={{
        position: 'relative', zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 28px', height: 58,
        borderBottom: '1px solid var(--border)',
        background: 'rgba(7,7,14,0.85)',
        backdropFilter: 'blur(20px)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, color: '#fff',
          }}>⚔</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em', color: 'var(--text)' }}>Arena</span>
          <span style={{
            fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent-violet-bright)',
            background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 4, padding: '2px 6px', letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>beta</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ModelPill name="Mistral" dot="var(--model-1)" />
          <span style={{ color: 'var(--text-dim)', fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>VS</span>
          <ModelPill name="Cohere" dot="var(--model-2)" />
          <div style={{ width: 1, height: 16, background: 'var(--border-bright)', margin: '0 4px' }} />
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Gemini Judge</span>
        </div>
      </header>

      {/* MESSAGES */}
      <main className="chat-scroll" style={{
        flex: 1, overflowY: 'auto', position: 'relative', zIndex: 1,
        padding: isEmpty ? 0 : '32px 20px 16px',
        display: 'flex', flexDirection: 'column',
        maxWidth: 1440, width: '100%', margin: '0 auto', alignSelf: 'stretch',
      }}>
        {isEmpty ? (
          <EmptyState />
        ) : (
          messages.map((msg, i) => (
            <div key={msg.id} className="animate-fade-up" style={{ marginBottom: 40, animationDelay: `${i * 0.04}s` }}>
              <UserMessage message={msg.problem} />
              {msg.pending
                ? <LoadingSkeleton />
                : <ArenaResponse solution1={msg.solution_1} solution2={msg.solution_2} judge={msg.judge} />
              }
            </div>
          ))
        )}

        {error && (
          <div style={{
            margin: '0 0 20px', padding: '12px 16px',
            background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.18)',
            borderRadius: 12, color: '#f87171', fontSize: 12.5,
            fontFamily: 'var(--font-mono)', display: 'flex', gap: 8,
          }}>
            <span style={{ opacity: 0.5, flexShrink: 0 }}>✕ ERR</span>
            <span>{error}</span>
          </div>
        )}
        <div ref={endRef} />
      </main>

      {/* INPUT BAR */}
      <div style={{
        position: 'relative', zIndex: 10, flexShrink: 0,
        padding: '14px 20px 20px',
        background: 'rgba(7,7,14,0.92)', backdropFilter: 'blur(24px)',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'var(--bg-2)',
            border: `1px solid ${isLoading ? 'rgba(124,58,237,0.4)' : 'var(--border-bright)'}`,
            borderRadius: 14, padding: '8px 8px 8px 18px',
            transition: 'border-color 0.25s, box-shadow 0.25s',
            boxShadow: isLoading ? '0 0 0 3px rgba(124,58,237,0.08)' : 'none',
          }}>
            {isLoading && (
              <div style={{ display: 'flex', gap: 3.5, flexShrink: 0 }}>
                <span className="dot-1" style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-violet-bright)', display: 'block' }} />
                <span className="dot-2" style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-violet-bright)', display: 'block' }} />
                <span className="dot-3" style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-violet-bright)', display: 'block' }} />
              </div>
            )}
            <input
              ref={inputRef}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder={isLoading ? 'Models are battling…' : 'Ask a coding question…'}
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text)', fontSize: 15, fontFamily: 'var(--font-body)',
                caretColor: 'var(--accent-violet-bright)', lineHeight: 1.5,
              }}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              style={{
                flexShrink: 0, width: 36, height: 36, borderRadius: 10,
                background: inputValue.trim() && !isLoading
                  ? 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))'
                  : 'var(--bg-3)',
                border: `1px solid ${inputValue.trim() && !isLoading ? 'transparent' : 'var(--border)'}`,
                color: inputValue.trim() && !isLoading ? '#fff' : 'var(--text-dim)',
                cursor: inputValue.trim() && !isLoading ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17, fontWeight: 600,
                transition: 'all 0.2s',
              }}
            >
              ↑
            </button>
          </div>
          <p style={{ textAlign: 'center', marginTop: 8, fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
            Mistral · Cohere compete — Gemini decides · Enter to send
          </p>
        </div>
      </div>
    </div>
  );
}

function ModelPill({ name, dot }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 5, padding: '3px 9px',
      borderRadius: 6, background: `${dot}12`, border: `1px solid ${dot}28`,
      fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: dot,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: dot, display: 'block' }} />
      {name}
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 28, padding: '60px 24px', textAlign: 'center',
    }}>
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <div style={{
          width: 76, height: 76, borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(59,130,246,0.12))',
          border: '1px solid var(--border-bright)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 30, margin: '0 auto',
        }}>⚔</div>
        <div style={{
          position: 'absolute', inset: -10, borderRadius: '50%',
          border: '1px dashed var(--border)', animation: 'none',
        }} />
      </div>

      <div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40,
          letterSpacing: '-0.04em', margin: '0 0 10px', lineHeight: 1.1,
          background: 'linear-gradient(135deg, var(--text) 40%, var(--text-muted))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Two models enter.<br />One wins.</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0, lineHeight: 1.7, fontFamily: 'var(--font-body)' }}>
          Ask any coding question — Mistral and Cohere compete,<br />Gemini scores and decides the winner.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 540 }}>
        {['Write a binary search in Python', 'Explain closures in JS', 'Design a LRU cache', 'Regex for email validation'].map(s => (
          <span key={s} style={{
            padding: '7px 14px', borderRadius: 8,
            border: '1px solid var(--border-bright)',
            color: 'var(--text-muted)', fontSize: 12,
            fontFamily: 'var(--font-mono)',
            background: 'var(--bg-2)',
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  const skBar = (w) => <div className="skeleton" style={{ height: 11, width: w, marginBottom: 8 }} />;

  const card = (borderColor) => (
    <div style={{
      flex: 1, minWidth: 0,
      background: 'var(--bg-2)', border: `1px solid ${borderColor}22`,
      borderRadius: 20, padding: '24px 28px',
    }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 18 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: borderColor, opacity: 0.5 }} />
        <div className="skeleton" style={{ height: 10, width: 70 }} />
      </div>
      {skBar('88%')} {skBar('72%')}
      <div className="skeleton" style={{ height: 88, borderRadius: 10, margin: '12px 0' }} />
      {skBar('80%')} {skBar('55%')}
    </div>
  );

  return (
    <div style={{ margin: '16px 0' }}>
      <div style={{ display: 'flex', gap: 14 }}>
        {card('var(--model-1)')}
        <div style={{ width: 1, background: 'var(--border)', flexShrink: 0, margin: '12px 0' }} />
        {card('var(--model-2)')}
      </div>
      <div style={{
        marginTop: 14, background: 'var(--bg-2)', border: '1px solid var(--border)',
        borderRadius: 20, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 9,
      }}>
        {skBar('35%')} {skBar('55%')} {skBar('45%')}
      </div>
    </div>
  );
}