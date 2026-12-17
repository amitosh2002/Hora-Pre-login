import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Pause, Play, Sparkles, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import '../HoraVideoDemo/HoraVideoDemo.scss';

const HORA_LOGO = 'https://res.cloudinary.com/dwo8ge51h/image/upload/v1785561812/Hora-logo-template_icl86k.png';

function AutoAssignVisual() {
  const candidates = [
    { init: 'K', name: 'Kashika', reason: 'Last 6 changes to audit-log/', score: '92%', top: true },
    { init: 'V', name: 'Vikyath', reason: 'Reviewed 4 related PRs', score: '74%', top: false },
    { init: 'A', name: 'Arjun', reason: 'At sprint capacity (5/5)', score: 'Blocked', top: false },
  ];
  return (
    <div className="hv-friday-window">
      <div className="hv-friday-head">
        <div className="hv-friday-avatar"><Sparkles size={18} /></div>
        <div>
          <strong>HRA-221 · Fix pagination in audit log</strong>
          <small>Friday Auto-Assign Engine</small>
        </div>
        <span>AUTO-ASSIGNED</span>
      </div>
      {candidates.map((c) => (
        <div key={c.name} className="hv-insight-row" style={{ padding: '9px 0' }}>
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: c.top ? '#4f46e5' : '#e2e8f0',
              color: c.top ? '#fff' : '#475569',
              display: 'grid',
              placeItems: 'center',
              fontSize: '10px',
              fontWeight: 700,
              flex: 'none',
            }}
          >
            {c.init}
          </span>
          <div style={{ flex: 1 }}>
            <b style={{ display: 'block', color: '#0f1117', fontSize: '12px' }}>{c.name}</b>
            <span style={{ color: '#5a6072', fontSize: '10px' }}>{c.reason}</span>
          </div>
          <em style={{ color: c.score === 'Blocked' ? '#b45309' : '#4f46e5', fontWeight: 700 }}>{c.score}</em>
        </div>
      ))}
      <div className="hv-automation-note" style={{ marginTop: '10px' }}>
        <span><Check size={14} /></span>
        <div>
          <b>Assigned to Kashika</b>
          <small>Score 92% · Within sprint headroom (3/5 tickets)</small>
        </div>
      </div>
    </div>
  );
}

function RebalanceVisual() {
  return (
    <div className="hv-metrics-window">
      <div className="hv-metrics-head">
        <div>
          <small>SPRINT 14 · LOAD REBALANCING</small>
          <strong>Overload detected &rarr; task reassigned</strong>
        </div>
        <span><Users size={13} /> BALANCED</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ background: '#ffffff', border: '1px solid rgba(180,83,9,0.25)', borderRadius: '10px', padding: '10px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
            <strong style={{ color: '#0f1117' }}>Arjun · Overloaded</strong>
            <span style={{ color: '#b45309', fontWeight: 600, fontSize: '11px' }}>5/5 &rarr; 4/5 tickets</span>
          </div>
          <div style={{ height: '5px', borderRadius: '5px', background: 'rgba(15,17,23,0.08)', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '80%' }}
              transition={{ duration: 1, delay: 0.4 }}
              style={{ height: '100%', background: '#f59e0b', borderRadius: '5px' }}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, color: '#4f46e5' }}
        >
          <span>HRA-224 moved from Arjun</span>
          <ArrowRight size={13} />
          <span>Kashika</span>
        </motion.div>

        <div style={{ background: '#ffffff', border: '1px solid rgba(5,150,105,0.25)', borderRadius: '10px', padding: '10px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
            <strong style={{ color: '#0f1117' }}>Kashika · Balanced</strong>
            <span style={{ color: '#059669', fontWeight: 600, fontSize: '11px' }}>3/5 &rarr; 4/5 tickets</span>
          </div>
          <div style={{ height: '5px', borderRadius: '5px', background: 'rgba(15,17,23,0.08)', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: '60%' }}
              animate={{ width: '80%' }}
              transition={{ duration: 1, delay: 0.4 }}
              style={{ height: '100%', background: '#059669', borderRadius: '5px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TicketScanVisual() {
  const matrix = [
    { label: 'Domain', val: 'Backend' },
    { label: 'Stack', val: 'Node.js' },
    { label: 'Module', val: 'audit-log/' },
    { label: 'Matrix Score', val: '92% match' },
  ];
  return (
    <div className="hv-friday-window">
      <div className="hv-friday-head">
        <div className="hv-friday-avatar"><Sparkles size={18} /></div>
        <div>
          <strong>Scanning HRA-221</strong>
          <small>Storing keywords into signal matrix</small>
        </div>
        <span>MATRIX</span>
      </div>
      <div style={{ background: '#ffffff', border: '1px solid rgba(15,17,23,0.09)', borderRadius: '10px', padding: '12px', position: 'relative', overflow: 'hidden', marginBottom: '10px' }}>
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.12), transparent)', pointerEvents: 'none' }}
        />
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f1117', marginBottom: '4px' }}>Fix pagination in audit log</div>
        <div style={{ fontSize: '11px', color: '#5a6072' }}>Cursor offset skips records on page 3+ in `audit-log/`</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
        {matrix.map((cell, i) => (
          <motion.div
            key={cell.label}
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.16 }}
            style={{
              background: cell.label === 'Matrix Score' ? 'rgba(99,102,241,0.08)' : '#ffffff',
              border: cell.label === 'Matrix Score' ? '1px solid rgba(99,102,241,0.3)' : '1px solid rgba(15,17,23,0.09)',
              borderRadius: '8px',
              padding: '8px 10px',
            }}
          >
            <div style={{ fontSize: '9px', fontWeight: 700, color: '#5a6072', textTransform: 'uppercase', letterSpacing: '0.6px' }}>{cell.label}</div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: cell.label === 'Matrix Score' ? '#4f46e5' : '#0f1117', marginTop: '2px' }}>{cell.val}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function FridayOutroVisual() {
  return (
    <div className="hv-outro-visual">
      <div className="hv-outro-logo"><img src={HORA_LOGO} alt="" /></div>
      <strong>Friday <span>AI PM.</span></strong>
      <div className="hv-outro-url">hora.team/friday <ArrowUpRight size={15} /></div>
    </div>
  );
}

const SCENES = [
  {
    id: 'scan',
    num: '01',
    short: 'Scan ticket',
    eyebrow: 'Domain extraction',
    title: <>Reads the ticket &amp; <span>extracts domain.</span></>,
    desc: 'Friday scans incoming tickets to identify the exact stack, files, and domain expertise needed.',
    duration: 4500,
    Visual: TicketScanVisual,
  },
  {
    id: 'assign',
    num: '02',
    short: 'Auto-assign',
    eyebrow: 'Developer matching',
    title: <>Checks developers &amp; <span>auto-assigns.</span></>,
    desc: 'Friday compares repo history, PR reviews, and headroom to route the ticket to the best owner.',
    duration: 4500,
    Visual: AutoAssignVisual,
  },
  {
    id: 'rebalance',
    num: '03',
    short: 'Rebalance load',
    eyebrow: 'Zero-overload guard',
    title: <>Rebalances overloaded <span>sprint queues.</span></>,
    desc: 'When a developer hits capacity, Friday shifts tasks to available teammates to keep load balanced.',
    duration: 4500,
    Visual: RebalanceVisual,
  },
  {
    id: 'outro',
    num: '04',
    short: 'Get started',
    eyebrow: 'Friday AI',
    title: <>A PM that <span>explains every decision.</span></>,
    desc: 'Connect your GitHub org and let Friday manage triage and sprint balance.',
    duration: 3500,
    Visual: FridayOutroVisual,
  },
];

export default function FridayPromoDemo() {
  const [pos, setPos] = useState({ index: 0, elapsed: 0 });
  const [paused, setPaused] = useState(false);

  const totalDuration = useMemo(() => SCENES.reduce((sum, s) => sum + s.duration, 0), []);

  useEffect(() => {
    if (paused) return undefined;
    const TICK = 50;
    const id = setInterval(() => {
      setPos((p) => {
        const dur = SCENES[p.index].duration;
        if (p.elapsed + TICK < dur) return { index: p.index, elapsed: p.elapsed + TICK };
        if (p.index + 1 >= SCENES.length) {
          setPaused(true);
          return { index: p.index, elapsed: dur };
        }
        return { index: p.index + 1, elapsed: 0 };
      });
    }, TICK);
    return () => clearInterval(id);
  }, [paused]);

  const scene = SCENES[pos.index];
  const Visual = scene.Visual;
  const elapsedTotal = SCENES.slice(0, pos.index).reduce((s, item) => s + item.duration, 0) + pos.elapsed;
  const fmt = (ms) => `0:${String(Math.floor(ms / 1000)).padStart(2, '0')}`;

  return (
    <div className="hora-promo">
      <div className="hv-header">
        <span className="hv-brand">
          <img src={HORA_LOGO} alt="Hora" />
          Friday AI
        </span>
        <span className="hv-header-center">
          <i /> AUTO-ASSIGN &amp; SPRINT MANAGEMENT
        </span>
      </div>

      <div className="hv-content" key={pos.index} onClick={() => setPaused((v) => !v)} style={{ cursor: 'pointer' }}>
        <div className="hv-copy">
          <div className="hv-eyebrow">{scene.eyebrow}</div>
          <h1>{scene.title}</h1>
          <p>{scene.desc}</p>
          <div className="hv-copy-foot">
            <span className="hv-scene-number">{scene.num}</span>
            <span className="hv-copy-divider" />
            <span>{scene.short.toUpperCase()}</span>
          </div>
        </div>

        <div className="hv-visual-wrap">
          <Visual />
        </div>
      </div>

      <div className="hv-player-bottom">
        <button
          type="button"
          className="hv-play-btn"
          onClick={() => {
            if (paused && pos.index === SCENES.length - 1 && pos.elapsed >= SCENES[pos.index].duration) {
              setPos({ index: 0, elapsed: 0 });
              setPaused(false);
            } else {
              setPaused((v) => !v);
            }
          }}
          aria-label={paused ? 'Play demo' : 'Pause demo'}
        >
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </button>

        <div className="hv-segs">
          {SCENES.map((s, idx) => {
            const pct = idx < pos.index ? 100 : idx === pos.index ? Math.min(100, (pos.elapsed / s.duration) * 100) : 0;
            return (
              <button
                key={s.id}
                type="button"
                className={idx === pos.index ? 'is-on' : ''}
                onClick={() => {
                  setPos({ index: idx, elapsed: 0 });
                  setPaused(false);
                }}
              >
                <div className="hv-bar"><u style={{ width: `${pct}%` }} /></div>
                <span>{s.num} {s.short}</span>
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: '11px', color: '#5a6072', fontVariantNumeric: 'tabular-nums' }}>
          {fmt(elapsedTotal)} / {fmt(totalDuration)}
        </span>
      </div>
    </div>
  );
}
