import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, GitMerge, Pause, Play, Sparkles } from 'lucide-react';
import './HoraVideoDemo.scss';

const HORA_LOGO = 'https://res.cloudinary.com/dwo8ge51h/image/upload/v1785561812/Hora-logo-template_icl86k.png';

function BoardVisual() {
  const columns = [
    { name: 'IN REVIEW', count: '02', cards: [{ id: 'HRA-209', name: 'Sprint summary API', tag: 'Backend' }] },
    { name: 'DONE', count: '08', cards: [{ id: 'HRA-201', name: 'Auth callback fix', tag: 'Bug', done: true }] },
  ];
  return (
    <div className="hv-board-window">
      <div className="hv-board-top">
        <div>
          <small>PROJECT / CORE PLATFORM</small>
          <strong>Sprint 14 <span>·</span> Engineering</strong>
        </div>
        <div className="hv-avatar-stack"><i>AK</i><i>JD</i><i>MS</i><b>+3</b></div>
      </div>
      <div className="hv-board-columns">
        {columns.map((col) => (
          <div className="hv-board-column" key={col.name}>
            <div className="hv-column-label">{col.name}<span>{col.count}</span></div>
            {col.cards.map((card) => (
              <div className={`hv-ticket ${card.active ? 'is-active' : ''}`} key={card.id}>
                <small>{card.id}</small>
                <strong>{card.name}</strong>
                <span className={`hv-ticket-tag ${card.done ? 'done' : ''}`}>
                  {card.done ? <><Check size={10} /> Shipped</> : card.tag}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="hv-automation-note">
        <span><GitMerge size={14} /></span>
        <div>
          <b>PR #481 merged</b>
          <small>HRA-214 moved to In Review automatically</small>
        </div>
        <Check size={16} />
      </div>
    </div>
  );
}

function MetricsVisual() {
  const bars = [28, 43, 35, 57, 48, 70, 62, 86, 74, 95, 82, 100];
  return (
    <div className="hv-metrics-window">
      <div className="hv-metrics-head">
        <div>
          <small>ENGINEERING ANALYTICS</small>
          <strong>Delivery performance</strong>
        </div>
        <span>LAST 30 DAYS <ChevronRight size={13} /></span>
      </div>
      <div className="hv-metric-cards">
        <div><small>Deployment frequency</small><strong>3.8 <em>/ day</em></strong><span className="positive">↗ 18.4%</span></div>
        <div><small>Lead time for changes</small><strong>5.2 <em>hrs</em></strong><span className="positive">↘ 12.1%</span></div>
        <div><small>Change failure rate</small><strong>4.0<em>%</em></strong><span className="positive">↘ 2.3%</span></div>
        <div><small>Time to restore</small><strong>38 <em>min</em></strong><span className="positive">↘ 9.6%</span></div>
      </div>
      <div className="hv-chart-area">
        <div className="hv-chart-title">
          <b>Deployment activity</b>
          <span>Deployments over time</span>
        </div>
        <div className="hv-bars">
          {bars.map((h, i) => (
            <i key={i} style={{ '--bar-height': `${h}%`, '--bar-delay': `${i * 55}ms` }} />
          ))}
        </div>
        <div className="hv-chart-axis">
          <span>WEEK 1</span><span>WEEK 2</span><span>WEEK 3</span><span>WEEK 4</span>
        </div>
      </div>
    </div>
  );
}

function FridayVisual() {
  return (
    <div className="hv-friday-window">
      <div className="hv-friday-head">
        <div className="hv-friday-avatar"><Sparkles size={20} /></div>
        <div>
          <strong>Friday</strong>
          <small>Your AI project manager</small>
        </div>
        <span>READY TO HELP</span>
      </div>
      <div className="hv-chat-bubble user">What should we focus on before this sprint ends?</div>
      <div className="hv-chat-answer">
        <div className="hv-answer-icon"><Sparkles size={15} /></div>
        <div>
          <b>Here’s your sprint snapshot</b>
          <p>Three tickets need attention to keep the sprint on track.</p>
          <div className="hv-insight-row"><span className="hv-insight-dot amber" /><span><b>HRA-214</b> · In review for 2 days</span><em>Review</em></div>
          <div className="hv-insight-row"><span className="hv-insight-dot purple-dot" /><span><b>HRA-220</b> · No assignee</span><em>Assign</em></div>
          <div className="hv-insight-row"><span className="hv-insight-dot green-dot" /><span><b>HRA-223</b> · Blocked by API</span><em>Unblock</em></div>
        </div>
      </div>
      <div className="hv-friday-prompt">Ask Friday about your project… <span>↑</span></div>
    </div>
  );
}

function OutroVisual() {
  return (
    <div className="hv-outro-visual">
      <div className="hv-outro-logo"><img src={HORA_LOGO} alt="" /></div>
      <strong>Make work <span>flow.</span></strong>
      <div className="hv-outro-url">hora.team <ArrowUpRight size={15} /></div>
    </div>
  );
}

const SCENES = [
  {
    id: 'board',
    num: '01',
    short: 'Sprint board',
    eyebrow: 'GitHub-native planning',
    title: <>Sprint boards that <span>update themselves.</span></>,
    desc: 'Commits, reviews, merges, and deploys move tickets automatically—so standups run on real data.',
    duration: 4500,
    Visual: BoardVisual,
  },
  {
    id: 'metrics',
    num: '02',
    short: 'DORA metrics',
    eyebrow: 'Engineering analytics',
    title: <>DORA metrics, <span>straight from git.</span></>,
    desc: 'Deployment frequency, lead time, change failure rate, and MTTR computed from your real PRs and deploys.',
    duration: 4500,
    Visual: MetricsVisual,
  },
  {
    id: 'friday',
    num: '03',
    short: 'Friday AI',
    eyebrow: 'AI Project Manager',
    title: <>Meet Friday, <span>your AI PM.</span></>,
    desc: 'Friday reads each ticket, maps it to your code, and recommends the right owner with clear reasons.',
    duration: 4500,
    Visual: FridayVisual,
  },
  {
    id: 'outro',
    num: '04',
    short: 'Get started',
    eyebrow: 'Hora',
    title: <>Run your next sprint <span>on real commits.</span></>,
    desc: 'Connect GitHub in under two minutes and watch your board fill itself in.',
    duration: 3500,
    Visual: OutroVisual,
  },
];

export default function HoraPromoVideo() {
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
      <div className="hv-noise" />
      <div className="hv-header">
        <span className="hv-brand">
          <img src={HORA_LOGO} alt="Hora" />
          Hora
        </span>
        <span className="hv-header-center">
          <i /> PRODUCT WALKTHROUGH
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
          <div className="hv-visual-glow" />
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

        <span style={{ fontSize: '11px', color: '#8992b0', fontVariantNumeric: 'tabular-nums' }}>
          {fmt(elapsedTotal)} / {fmt(totalDuration)}
        </span>
      </div>
    </div>
  );
}
