import React, { useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import hljs from 'highlight.js';

export default function ArenaResponse({ solution1, solution2, judge }) {
  useEffect(() => {
    hljs.highlightAll();
  }, [solution1, solution2]);

  const winner = useMemo(() => {
    if (!judge) return null;
    if (judge.solution_1_score > judge.solution_2_score) return 1;
    if (judge.solution_2_score > judge.solution_1_score) return 2;
    return 0; // tie
  }, [judge]);

  return (
    <div className="animate-fade-up" style={{ marginTop: 20 }}>
      {/* Solutions grid */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'stretch' }}>
        <SolutionCard
          label="Mistral"
          color="var(--model-1)"
          content={solution1}
          score={judge?.solution_1_score}
          isWinner={winner === 1}
          isTie={winner === 0}
          index={1}
        />

        {/* VS divider */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: 8, flexShrink: 0, padding: '12px 0',
        }}>
          <div style={{ flex: 1, width: 1, background: 'linear-gradient(to bottom, transparent, var(--border-bright), transparent)' }} />
          <span style={{
            fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
            color: 'var(--text-dim)', letterSpacing: '0.1em',
            padding: '6px 0',
          }}>VS</span>
          <div style={{ flex: 1, width: 1, background: 'linear-gradient(to bottom, transparent, var(--border-bright), transparent)' }} />
        </div>

        <SolutionCard
          label="Cohere"
          color="var(--model-2)"
          content={solution2}
          score={judge?.solution_2_score}
          isWinner={winner === 2}
          isTie={winner === 0}
          index={2}
        />
      </div>

      {/* Judge panel */}
      {judge && (
        <JudgePanel judge={judge} winner={winner} />
      )}
    </div>
  );
}

function SolutionCard({ label, color, content, score, isWinner, isTie, index }) {
  const borderColor = isWinner ? color : 'var(--border)';
  const glowColor = isWinner ? (index === 1 ? 'rgba(249,115,22,0.12)' : 'rgba(59,130,246,0.12)') : 'transparent';

  return (
    <div style={{
      flex: 1, minWidth: 0,
      background: 'var(--bg-2)',
      border: `1px solid ${borderColor}`,
      borderRadius: 20,
      overflow: 'hidden',
      transition: 'box-shadow 0.3s',
      boxShadow: isWinner ? `0 0 30px ${glowColor}, 0 0 60px ${glowColor}` : 'none',
      display: 'flex', flexDirection: 'column',
      position: 'relative',
    }}>
      {/* Winner ribbon */}
      {isWinner && (
        <div style={{
          position: 'absolute', top: 0, right: 0,
          background: `linear-gradient(135deg, ${color}, ${color}aa)`,
          fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
          color: '#fff', padding: '4px 12px',
          borderBottomLeftRadius: 10,
          letterSpacing: '0.06em',
        }}>WINNER</div>
      )}
      {isTie && (
        <div style={{
          position: 'absolute', top: 0, right: 0,
          background: 'rgba(255,255,255,0.07)',
          fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
          color: 'var(--text-muted)', padding: '4px 12px',
          borderBottomLeftRadius: 10, letterSpacing: '0.06em',
        }}>TIE</div>
      )}

      {/* Card header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 24px 14px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: color, flexShrink: 0 }} />
          <span style={{
            fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 12,
            color: color, letterSpacing: '0.04em', textTransform: 'uppercase',
          }}>{label}</span>
        </div>
        {score !== undefined && (
          <ScoreBadge score={score} color={color} />
        )}
      </div>

      {/* Content */}
      <div className="prose-arena" style={{ padding: '20px 24px', flex: 1, overflow: 'hidden' }}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}

function ScoreBadge({ score, color }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 2,
      padding: '3px 10px', borderRadius: 8,
      background: `${color}14`, border: `1px solid ${color}30`,
    }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16, color }}>{score}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>/10</span>
    </div>
  );
}

function JudgePanel({ judge, winner }) {
  const { solution_1_score, solution_2_score, solution_1_reasoning, solution_2_reasoning } = judge;

  const verdictText = winner === 0
    ? 'Dead heat — a perfect tie.'
    : winner === 1
    ? 'Mistral takes the crown.'
    : 'Cohere wins the bout.';

  const verdictColor = winner === 0 ? 'var(--text-muted)' : winner === 1 ? 'var(--model-1)' : 'var(--model-2)';

  return (
    <div className="animate-fade-up" style={{
      marginTop: 14,
      background: 'var(--bg-2)', border: '1px solid var(--border)',
      borderRadius: 20, overflow: 'hidden',
    }}>
      {/* Judge header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(255,255,255,0.015)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 16 }}>⚖️</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
            Gemini's Verdict
          </span>
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, color: verdictColor,
          letterSpacing: '-0.01em',
        }}>{verdictText}</span>
      </div>

      {/* Score bars + reasoning */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        <ReasoningPanel
          label="Mistral"
          color="var(--model-1)"
          score={solution_1_score}
          reasoning={solution_1_reasoning}
          isWinner={winner === 1}
          borderRight
        />
        <ReasoningPanel
          label="Cohere"
          color="var(--model-2)"
          score={solution_2_score}
          reasoning={solution_2_reasoning}
          isWinner={winner === 2}
        />
      </div>
    </div>
  );
}

function ReasoningPanel({ label, color, score, reasoning, isWinner, borderRight }) {
  const pct = `${(score / 10) * 100}%`;

  return (
    <div style={{
      padding: '20px 24px',
      borderRight: borderRight ? '1px solid var(--border)' : 'none',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
          {isWinner && <span style={{ fontSize: 10, color: color, fontFamily: 'var(--font-mono)' }}>★</span>}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 20, color }}>
          {score}<span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>/10</span>
        </span>
      </div>

      {/* Score bar */}
      <div style={{ height: 5, background: 'var(--bg-3)', borderRadius: 99, marginBottom: 14, overflow: 'hidden' }}>
        <div
          className="score-bar-fill"
          style={{
            height: '100%',
            '--target-width': pct,
            width: pct,
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
            borderRadius: 99,
          }}
        />
      </div>

      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.65, fontFamily: 'var(--font-body)' }}>
        {reasoning}
      </p>
    </div>
  );
}

const markdownComponents = {
  h1: ({ node, ...props }) => <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--text)', margin: '20px 0 12px', letterSpacing: '-0.02em' }} {...props} />,
  h2: ({ node, ...props }) => <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--text)', margin: '16px 0 10px' }} {...props} />,
  h3: ({ node, ...props }) => <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, color: 'var(--text)', margin: '14px 0 8px' }} {...props} />,
  p:  ({ node, ...props }) => <p  style={{ margin: '0 0 12px', lineHeight: 1.7, color: 'var(--text-muted)', fontSize: 14 }} {...props} />,
  ul: ({ node, ...props }) => <ul style={{ paddingLeft: 20, margin: '0 0 12px', color: 'var(--text-muted)', fontSize: 14 }} {...props} />,
  ol: ({ node, ...props }) => <ol style={{ paddingLeft: 20, margin: '0 0 12px', color: 'var(--text-muted)', fontSize: 14 }} {...props} />,
  li: ({ node, ...props }) => <li style={{ marginBottom: 4, lineHeight: 1.6 }} {...props} />,
  a:  ({ node, ...props }) => <a  style={{ color: 'var(--accent-cyan-bright)', textDecoration: 'underline', textUnderlineOffset: 3 }} {...props} />,
  strong: ({ node, ...props }) => <strong style={{ color: 'var(--text)', fontWeight: 600 }} {...props} />,
  code: ({ node, inline, className, children, ...props }) => {
    if (inline) {
      return (
        <code style={{
          fontFamily: 'var(--font-mono)', fontSize: 12.5,
          background: 'rgba(255,255,255,0.06)', color: 'var(--accent-cyan-bright)',
          padding: '2px 6px', borderRadius: 5,
          border: '1px solid var(--border-bright)',
        }} {...props}>{children}</code>
      );
    }
    return (
      <div style={{
        borderRadius: 12, overflow: 'hidden', margin: '12px 0',
        border: '1px solid var(--border-bright)',
        background: '#0b0b14',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 14px',
          borderBottom: '1px solid var(--border)',
          background: 'rgba(255,255,255,0.025)',
        }}>
          <div style={{ display: 'flex', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57', display: 'block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e', display: 'block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840', display: 'block' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.05em' }}>
            {className?.replace('language-', '') || 'code'}
          </span>
        </div>
        <pre style={{ margin: 0, padding: '16px', overflowX: 'auto' }}>
          <code className={className} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.6, color: '#c9d1d9' }} {...props}>
            {children}
          </code>
        </pre>
      </div>
    );
  },
};