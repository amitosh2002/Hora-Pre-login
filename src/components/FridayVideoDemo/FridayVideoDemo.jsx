import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, GitBranch, Lock, Pause, Play, ShieldAlert, Sparkles } from 'lucide-react';
import SectionDivider from '../SectionDivider/SectionDivider';
import { FRIDAY_LANDING_SCENES } from '../FridayStoryboard/fridayScenes';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * (3 - 2 * t);
import './FridayVideoDemo.scss';

const HORA_LOGO = 'https://res.cloudinary.com/dwo8ge51h/image/upload/v1785561812/Hora-logo-template_icl86k.png';

/**
 * Video-style product demo for Friday: big cards on an indigo stage, captions
 * and a player bar with segmented progress. Scenes are pure CSS choreography;
 * this component only owns the clock (which scene, how far in) and pause state.
 */

const d = (s) => ({ '--d': `${s}s` });
const fmt = (ms) => {
  const t = Math.floor(ms / 1000);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

/* ───────────────────────── scenes ───────────────────────── */

const SceneTicket = memo(function SceneTicket() {
  return (
    <div className="fvd-s fvd-s1">
      <div className="fvd-card fvd-a" style={d(0.2)}>
        <span className="fvd-pts">3 pts</span>
        <span className="fvd-tid">HOR-214</span>
        <h4>Add retry to webhook sender</h4>
        <p>Failed deliveries should retry with backoff and log every attempt.</p>
        <i className="fvd-sk" style={{ width: '90%' }} />
        <i className="fvd-sk" style={{ width: '65%' }} />
      </div>
      <div className="fvd-col">
        <div className="fvd-card fvd-a" style={d(1.1)}>
          <div className="fvd-lbl">Skills Friday found</div>
          <div className="fvd-pills">
            {['Backend', 'Node.js', 'Webhooks'].map((b, k) => (
              <span key={b} className="fvd-pill fvd-pop" style={d(1.5 + k * 0.35)}>{b}</span>
            ))}
          </div>
        </div>
        <div className="fvd-card fvd-a" style={d(2.5)}>
          <div className="fvd-flex">
            <div className="fvd-grow">
              <div className="fvd-lbl">Confidence</div>
              <div className="fvd-bar"><i style={{ '--w': '82%', '--d': '2.9s' }} /></div>
            </div>
            <div className="fvd-big">82%</div>
          </div>
        </div>
      </div>
    </div>
  );
});

const DEVS = [
  { name: 'Priya', ini: 'P', bg: '#6366f1', skills: 'Node.js · Webhooks', evidence: '6 merged PRs in webhooks/. Built HOR-171, a similar ticket.', pct: 60, label: '3 of 5 tickets' },
  { name: 'Arjun', ini: 'A', bg: '#d9822b', skills: 'React · Node.js', evidence: 'Mostly frontend work this quarter.', pct: 100, label: '5 of 5 tickets', full: true },
  { name: 'Meera', ini: 'M', bg: '#3b82f6', skills: 'Node.js · Redis', evidence: '2 PRs in queue/ last month.', pct: 40, label: '2 of 5 tickets' },
];

const SceneContext = memo(function SceneContext() {
  return (
    <div className="fvd-s fvd-s2">
      <div className="fvd-card fvd-a" style={d(0.1)}>
        <div className="fvd-lbl"><GitBranch size={14} /> Repo scan</div>
        <div className="fvd-pills">
          {['package.json', 'Node.js', 'Redis', 'Docker'].map((c, k) => (
            <span key={c} className={`fvd-pill fvd-pop ${k === 0 ? 'fvd-pill--file' : ''}`} style={d(0.4 + k * 0.35)}>{c}</span>
          ))}
        </div>
      </div>
      <div className="fvd-col">
        {DEVS.map((p, k) => (
          <div key={p.name} className={`fvd-card fvd-dev fvd-a ${p.full ? 'is-full' : ''}`} style={d(1.3 + k * 0.45)}>
            <div className="fvd-flex">
              <div className="fvd-av" style={{ background: p.bg }}>{p.ini}</div>
              <div className="fvd-grow">
                <div className="fvd-nm">{p.name} <small>Backend engineer</small></div>
                <p>{p.evidence}</p>
                <span className="fvd-skills">{p.skills}</span>
              </div>
              <div className="fvd-load">
                <b>{p.label}</b>
                <div className="fvd-bar"><i style={{ '--w': `${p.pct}%`, '--d': `${2 + k * 0.45}s`, background: p.full ? '#d9822b' : undefined }} /></div>
                {p.full && <span className="fvd-tag">At capacity</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

const SceneBoard = memo(function SceneBoard() {
  return (
    <div className="fvd-s fvd-s3">
      <div className="fvd-card fvd-sg fvd-a" style={d(0.2)}>
        <div className="fvd-flex">
          <div className="fvd-orb" aria-hidden="true">✦</div>
          <div className="fvd-grow">
            <div className="fvd-lbl" style={{ margin: 0 }}>Friday suggests Priya</div>
            <div className="fvd-nm"><span className="fvd-tid">HOR-214</span> Add retry to webhook sender</div>
          </div>
        </div>
        <ul className="fvd-why">
          <li>Strongest Node.js evidence in webhooks/</li>
          <li>Built similar ticket HOR-171</li>
          <li>2 of 5 slots open, no blockers</li>
        </ul>
        <div className="fvd-acts">
          <span className="fvd-btn fvd-go">
            <span className="fvd-t1">Assign to Priya</span>
            <span className="fvd-t2">Assigned ✓</span>
          </span>
          <span className="fvd-btn">Not now</span>
          <svg className="fvd-cur" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 2l7 19 3-8 8-3z" fill="#14132b" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="fvd-col">
        <div className="fvd-card fvd-board fvd-a" style={d(0.9)}>
          <div className="fvd-boardcol">
            <div className="fvd-lbl">Backlog</div>
            <div className="fvd-mini fvd-leave"><span className="fvd-tid">HOR-214</span> Add retry to webhook sender</div>
            <div className="fvd-mini"><span className="fvd-tid">HOR-221</span> Fix timezone in sprint report</div>
          </div>
          <div className="fvd-boardcol">
            <div className="fvd-lbl">In progress</div>
            <div className="fvd-mini"><span className="fvd-tid">HOR-209</span> Calendar drag to resize <em>Arjun</em></div>
            <div className="fvd-mini fvd-enter"><span className="fvd-tid">HOR-214</span> Add retry to webhook sender <em className="is-p">Priya</em></div>
          </div>
        </div>
        <div className="fvd-card fvd-toast fvd-a" style={d(3.4)}>
          <div className="fvd-flex">
            <div className="fvd-av fvd-ok"><Check size={16} /></div>
            <div className="fvd-grow"><div className="fvd-nm">Priya now has 4 of 5 tickets</div></div>
          </div>
        </div>
      </div>
    </div>
  );
});

const SceneShip = memo(function SceneShip() {
  return (
    <div className="fvd-s fvd-s4">
      <div className="fvd-card fvd-git fvd-a" style={d(0.1)}>
        <div className="fvd-lbl">Git</div>
        <svg viewBox="0 0 160 150" aria-hidden="true">
          <line x1="40" y1="14" x2="40" y2="136" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="5 5" />
          <path className="fvd-draw" pathLength="1" d="M40 30 C 112 30, 112 96, 40 102" fill="none" stroke="#6366f1" strokeWidth="3" />
          {[[40, 22, '#3b82f6'], [40, 62, '#3b82f6'], [40, 136, '#ef4444']].map(([x, y, c]) => (
            <circle key={y} cx={x} cy={y} r="8" fill="#fff" stroke={c} strokeWidth="4" />
          ))}
          <circle className="fvd-node" cx="40" cy="102" r="9" fill="#6366f1" stroke="#6366f1" strokeWidth="4" />
          <text className="fvd-merged" x="58" y="106" fontSize="11" fontWeight="700" fill="#4f46e5">PR merged</text>
        </svg>
      </div>
      <div className="fvd-card fvd-a" style={d(0.5)}>
        <div className="fvd-lbl">Pull request #142</div>
        <div className="fvd-moved">
          <span className="fvd-tid">HOR-214</span>
          <span className="fvd-status">
            <span className="fvd-t1">In review</span>
            <span className="fvd-t2">Moved to Done</span>
          </span>
        </div>
        <ul className="fvd-checks">
          {['Tests passed', 'Lint clean', 'Build succeeded'].map((c, k) => (
            <li key={c} className="fvd-pop" style={d(2.1 + k * 0.45)}><span><Check size={11} /></span>{c}</li>
          ))}
        </ul>
      </div>
      <div className="fvd-card fvd-upd fvd-a" style={d(1.0)}>
        <div className="fvd-lbl"><Sparkles size={13} /> Friday update</div>
        {['Shipped: webhook retry (HOR-214)', 'Blocked: HOR-230 waits on HOR-228', 'Watch: Arjun is at his sprint limit'].map((l, k) => (
          <p key={l} className="fvd-a" style={d(3.4 + k * 0.6)}>{l}</p>
        ))}
      </div>
    </div>
  );
});


/* -- scoring: six weighted factors build up Priya's score -- */

const FACTORS = [
  { k: 'Skill match', w: 35, s: 100 },
  { k: 'Project experience', w: 20, s: 90 },
  { k: 'Similar work', w: 15, s: 80 },
  { k: 'Sprint capacity', w: 15, s: 60 },
  { k: 'Availability', w: 10, s: 80 },
  { k: 'Dependencies', w: 5, s: 100 },
];

function SceneScoring({ t = 0, duration = 6500 }) {
  const p = t / duration;
  const rows = FACTORS.map((f, i) => {
    const r = ease(clamp((p * 1.45 - 0.05 - i * 0.12) / 0.2));
    return { ...f, r, pts: ((f.w * f.s) / 100) * r };
  });
  const total = rows.reduce((a, r) => a + r.pts, 0);
  const C = 2 * Math.PI * 38;
  return (
    <div className="fvd-s fvd-s5">
      <div className="fvd-card fvd-a" style={d(0.1)}>
        <div className="fvd-flex">
          <div className="fvd-av">P</div>
          <div className="fvd-grow"><div className="fvd-nm">Priya</div><p>Candidate for HOR-214</p></div>
          <div className="fvd-ring">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#e0e7ff" strokeWidth="10" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#4f46e5" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C * (1 - total / 100)} transform="rotate(-90 50 50)" />
            </svg>
            <b>{Math.round(total)}</b>
          </div>
        </div>
        <ul className="fvd-factors">
          {rows.map((r) => (
            <li key={r.k}>
              <div className="fvd-factors__row"><span>{r.k} <em>{r.w}%</em></span><b>+{r.pts.toFixed(1)}</b></div>
              <div className="fvd-bar"><i className="fvd-live" style={{ width: `${r.s * r.r}%` }} /></div>
            </li>
          ))}
        </ul>
        <div className={`fvd-outcome ${total >= 85 ? 'is-on' : ''}`}><Check size={14} /> Score 85+ with confidence 75%+ qualifies for auto-assign</div>
      </div>
      <div className="fvd-col">
        <div className="fvd-card fvd-a" style={d(1.4)}>
          <div className="fvd-lbl">Everyone else</div>
          <div className="fvd-flex fvd-other"><div className="fvd-av" style={{ background: '#3b82f6' }}>M</div><div className="fvd-grow"><div className="fvd-nm">Meera</div><p>Suggest only</p></div><div className="fvd-big fvd-big--sm">68</div></div>
          <div className="fvd-flex fvd-other is-off"><div className="fvd-av" style={{ background: '#d9822b' }}>A</div><div className="fvd-grow"><div className="fvd-nm">Arjun</div><p>Not eligible, at capacity</p></div><div className="fvd-big fvd-big--sm">&mdash;</div></div>
        </div>
        <div className="fvd-card fvd-note fvd-a" style={d(2.6)}>
          <ShieldAlert size={16} />
          <p>The capacity check runs before skill score, so a perfect match cannot override it.</p>
        </div>
      </div>
    </div>
  );
}

/* -- policy gate: a beam sweeps the five lanes and tickets drop in -- */

const LANES = [
  { k: 'auto', t: 'Auto-assign', r: 'Score 85+, confidence 75%+' },
  { k: 'rec', t: 'Recommend', r: 'Score 70+, confidence 60%+' },
  { k: 'sug', t: 'Suggest only', r: 'Score 55 to 69' },
  { k: 'rev', t: 'Review required', r: 'Blocked or vague' },
  { k: 'dna', t: 'Do not assign', r: 'Full or no match' },
];

const SceneGate = memo(function SceneGate() {
  return (
    <div className="fvd-s fvd-s6">
      <div className="fvd-gatebar fvd-a" style={d(0.1)}>
        <span><Sparkles size={13} /> Policy gate</span>
        <i className="fvd-sweepTrack"><u className="fvd-sweep" /></i>
      </div>
      <div className="fvd-lanes">
        {LANES.map((l, k) => (
          <div key={l.k} className={`fvd-lane fvd-lane--${l.k} fvd-a`} style={d(0.3 + k * 0.12)}>
            <b>{l.t}</b>
            <small>{l.r}</small>
            {l.k === 'auto' && (
              <div className="fvd-drop fvd-drop--ok" style={d(1.7)}>
                <span className="fvd-tid">HOR-214</span> to Priya <Check size={13} />
              </div>
            )}
            {l.k === 'rev' && (
              <div className="fvd-drop fvd-drop--hold" style={d(3.4)}>
                <span className="fvd-tid">HOR-230</span> Blocked by HOR-228 <Lock size={13} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});

/* -- rebalance: tickets hop to a teammate with room, the scale levels -- */

function SceneRebalance({ t = 0 }) {
  const LAND = [1.9, 3.0, 4.1];
  const done = LAND.filter((s) => t / 1000 >= s).length;
  const started = LAND.filter((s) => t / 1000 >= s - 0.9).length;
  const ang = -13 + done * 4.3;
  const aPts = 24 - 2 * done;
  const mPts = 6 + 2 * done;
  const rows = [
    { n: 'Arjun', ini: 'A', bg: '#d9822b', pts: aPts },
    { n: 'Meera', ini: 'M', bg: '#3b82f6', pts: mPts },
  ];
  return (
    <div className="fvd-s fvd-s7">
      <div className="fvd-card fvd-a" style={d(0.1)}>
        <div className="fvd-scale" aria-hidden="true">
          <div className="fvd-beam" style={{ transform: `rotate(${ang}deg)` }}>
            <span className="fvd-pan fvd-pan--l" style={{ transform: `translateX(-50%) rotate(${-ang}deg)` }}>
              <i />
              <span className="fvd-stack">{Array.from({ length: 3 - started }).map((_, k) => <b key={k} />)}</span>
              <em>Arjun</em>
            </span>
            <span className="fvd-pan fvd-pan--r" style={{ transform: `translateX(-50%) rotate(${-ang}deg)` }}>
              <i />
              <span className="fvd-stack">{Array.from({ length: done }).map((_, k) => <b key={k} />)}</span>
              <em>Meera</em>
            </span>
          </div>
          <b className="fvd-post" />
          {LAND.map((s) => <i key={s} className="fvd-cube" style={d(s - 0.9)} />)}
        </div>
      </div>
      <div className="fvd-col">
        {rows.map((r) => {
          const pct = (r.pts / 20) * 100;
          const over = pct > 100;
          return (
            <div key={r.n} className="fvd-card fvd-a" style={d(r.n === 'Arjun' ? 0.5 : 0.8)}>
              <div className="fvd-flex">
                <div className="fvd-av" style={{ background: r.bg }}>{r.ini}</div>
                <div className="fvd-grow">
                  <div className="fvd-nm">{r.n} <small className={over ? 'is-over' : undefined}>{r.pts} of 20 pts &middot; {Math.round(pct)}%</small></div>
                  <div className="fvd-bar"><i className={`fvd-live ${over ? 'is-over' : ''}`} style={{ width: `${clamp(pct, 0, 100)}%` }} /></div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="fvd-card fvd-note fvd-a" style={d(1.1)}>
          <Sparkles size={16} />
          <p>{done < 3 ? 'Scope grew mid-sprint. Friday moves untouched tickets to a teammate with room.' : 'Both under their limit. Nobody pushed past 100%.'}</p>
        </div>
      </div>
    </div>
  );
}

const SCENE_VIEWS = {
  ticket: SceneTicket,
  context: SceneContext,
  scoring: SceneScoring,
  gate: SceneGate,
  board: SceneBoard,
  rebalance: SceneRebalance,
  ship: SceneShip,
};
// scenes whose numbers are driven by the demo clock
const TIMED = new Set(['scoring', 'rebalance']);

/* ───────────────────────── component ───────────────────────── */

export default function FridayVideoDemo({
  scenes = FRIDAY_LANDING_SCENES,
  heading = 'Meet Friday, the PM that speaks fluent git.',
  subtitle = 'Friday reads each ticket, checks who has room, and recommends an owner with verified code context. Anything uncertain waits for you.',
  badge = 'Sprint Automation Engine',
  articleHref = '/friday', // pass null to hide the link
}) {
  const rootRef = useRef(null);
  const [pos, setPos] = useState({ i: 0, el: 0, run: 0 });
  // Respect prefers-reduced-motion: start paused, no choreography
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(reduced);
  // Without IntersectionObserver support, just treat the demo as visible
  const [inView, setInView] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));

  const total = scenes.reduce((a, s) => a + (s.duration || 5000), 0);
  const playing = !paused && inView && !reduced;

  // Only run while the demo is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The clock
  useEffect(() => {
    if (!playing) return undefined;
    const TICK = 50;
    const id = setInterval(() => {
      setPos((p) => {
        const dur = scenes[p.i]?.duration || 5000;
        return p.el + TICK >= dur ? { i: (p.i + 1) % scenes.length, el: 0, run: p.run + 1 } : { ...p, el: p.el + TICK };
      });
    }, TICK);
    return () => clearInterval(id);
  }, [playing, scenes]);

  const go = useCallback((n) => {
    setPos((p) => ({ i: (n + scenes.length) % scenes.length, el: 0, run: p.run + 1 }));
  }, [scenes.length]);

  const scene = scenes[pos.i];
  const View = SCENE_VIEWS[scene.id] || SceneTicket;
  const timed = TIMED.has(scene.id);
  const elapsedTotal = scenes.slice(0, pos.i).reduce((a, s) => a + (s.duration || 5000), 0) + pos.el;
  const isPaused = paused || !inView;

  return (
    <section className="fvd" ref={rootRef}>
      <div className="fvd__container">
        <header className="fvd__header">
          <p className="eye">{badge}</p>
          <h2 className="fvd__title">{heading}</h2>
          <p className="fvd__subtitle">{subtitle}</p>
          {articleHref && <Link className="fvd__link" to={articleHref}>Read the full breakdown <ArrowUpRight size={15} /></Link>}
        </header>

        <div className={`fvd__app ${isPaused ? 'is-paused' : ''} ${reduced ? 'is-reduced' : ''}`}>
          <div
            className="fvd__stage"
            role="group"
            aria-label="Animated demo of Friday assigning a ticket"
            onClick={() => setPaused((v) => !v)}
          >
            {pos.i !== 1 && (
              <>
                <div className="fvd__brand">
                  <img src={HORA_LOGO} alt="" className="fvd__logo" />
                  Friday on Hora
                </div>
                <div className="fvd__url">app.hora.team / sprint-24 / friday-evaluation</div>
              </>
            )}

            <div className="fvd__scene" key={`${pos.i}-${pos.run}`}>
              <View t={timed ? pos.el : 0} duration={scene.duration} />
            </div>

            <div className="fvd__cap" key={`cap-${pos.i}-${pos.run}`}>
              <b>{scene.title}</b>
              <span>{scene.subtitle}</span>
            </div>
          </div>

          <div className="fvd__player">
            <button
              type="button"
              className="fvd__pp"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? 'Play demo' : 'Pause demo'}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <div className="fvd__segs" style={{ gridTemplateColumns: `repeat(${scenes.length}, 1fr)` }}>
              {scenes.map((s, n) => {
                const p = n < pos.i ? 1 : n === pos.i ? pos.el / (s.duration || 5000) : 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`fvd__seg ${n === pos.i ? 'on' : ''}`}
                    onClick={() => go(n)}
                    aria-current={n === pos.i ? 'step' : undefined}
                  >
                    <i><u style={{ width: `${p * 100}%` }} /></i>
                    <span><em>{String(n + 1).padStart(2, '0')}</em> {s.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="fvd__tm" aria-hidden="true">{fmt(elapsedTotal)} / {fmt(total)}</div>
          </div>
        </div>

        <div className="fvd__detail" aria-live="polite">
          <div className="fvd__detail-text">
            <span className="fvd__step">Step {pos.i + 1} of {scenes.length}</span>
            <h3>{scene.subtitle}</h3>
            <p>{scene.description}</p>
          </div>
          <div className="fvd__tags">
            {scene.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
        <p className="fvd__note">
          <span>{isPaused ? 'Paused · click the demo to play' : 'Click the demo to pause'} · {fmt(total)} full run</span>
        </p>
      </div>
    </section>
  );
}
