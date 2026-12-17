import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, X } from 'lucide-react';
import { FRIDAY_TECHNICAL_SCENES } from '../../../components/FridayStoryboard/fridayScenes';
import './FridayPage.scss';

const FridayStoryboard = lazy(() => import('../../../components/FridayStoryboard'));

export default function FridayPage() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState('a');
  const [stepStage, setStepStage] = useState(0);
  const [assignedMap, setAssignedMap] = useState({});

  const fridayDemoTickets = {
    a: {
      id: 'HRA-221',
      t: 'Fix pagination in audit log',
      c: [
        ['K', '#6ee7b7', 'Kashika', 'Last 6 changes to audit-log/', '92%'],
        ['V', '#fcd34d', 'Vikyath', 'Reviewed 4 related PRs', '74%'],
        ['M', '#a5b4fc', 'Meera', 'Lightest sprint load', '51%']
      ]
    },
    b: {
      id: 'HRA-222',
      t: 'Webhook retries drop events',
      c: [
        ['V', '#fcd34d', 'Vikyath', 'Wrote the webhook receiver', '95%'],
        ['K', '#6ee7b7', 'Kashika', 'Reviewed the retry logic', '68%'],
        ['M', '#a5b4fc', 'Meera', 'Recent queue work', '47%']
      ]
    },
    c: {
      id: 'HRA-223',
      t: 'Cycle time chart by repository',
      c: [
        ['M', '#a5b4fc', 'Meera', 'Built the metrics dashboard', '90%'],
        ['K', '#6ee7b7', 'Kashika', 'Changed the chart components', '72%'],
        ['V', '#fcd34d', 'Vikyath', 'Light sprint load', '49%']
      ]
    }
  };

  const demoSteps = [
    'Reading the ticket and linked files',
    'Matching files to recent authors and reviewers',
    'Checking each person’s sprint load'
  ];

  const factors = [
    { name: 'Skill Match', role: 'Primary Signal', desc: 'Parsed from repo manifests (Node, Redis, Docker) and commit language distributions.' },
    { name: 'Project Experience', role: 'Core Signal', desc: 'Historical PR merges, module touches, and directory-level code contributions.' },
    { name: 'Similar Work', role: 'Contextual Signal', desc: 'Semantic and structural similarity to previously resolved issues in Jira/Hora.' },
    { name: 'Sprint Capacity', role: 'Headroom Gate', desc: 'Active story points and ticket counts evaluated against the team headroom ceiling.' },
    { name: 'Availability', role: 'Live Telemetry', desc: 'Working hours, calendar schedule, and scheduled sprint leave.' },
    { name: 'Dependencies', role: 'Graph Analysis', desc: 'Co-location of dependent tickets and PR review bottlenecks in the current sprint.' }
  ];

  const policyGates = [
    { title: 'Auto-Assign', threshold: 'Score ≥85 · Conf ≥75%', desc: 'High-certainty match with verified code experience and clear headroom. Dispatches immediately.' },
    { title: 'Recommend', threshold: 'Score ≥70 · Conf ≥60%', desc: 'Strong match. Posts an actionable recommendation card to the backlog for one-click approval.' },
    { title: 'Suggest Only', threshold: 'Score 55–69', desc: 'Moderate match with limited recent history. Suggests ownership without automatic triage.' },
    { title: 'Review Required', threshold: 'Blocked / Ambiguous', desc: 'Upstream ticket dependency not closed, or task description has missing acceptance criteria.' },
    { title: 'Do Not Assign', threshold: 'Overloaded / No Match', desc: 'Engineer is at capacity cap (5/5 tickets) or has zero relevant stack history. Hard block.' }
  ];

  const faqs = [
    {
      q: 'How does Friday decide who should own a ticket?',
      a: 'Friday evaluates six deterministic engineering signals—skill match, project experience, similar work, sprint capacity, availability, and dependencies—using real repository activity.'
    },
    {
      q: 'Does Friday ever auto-assign without limits?',
      a: 'No. Strict headroom constraints reject candidates whose active sprint points or ticket count exceeds org capacity limits, regardless of skill score.'
    },
    {
      q: 'What happens when a ticket is blocked or ambiguous?',
      a: 'It routes to the Review Required gate so leads can resolve upstream dependencies or clarify acceptance criteria before assignment.'
    },
    {
      q: 'Can we approve suggestions with one click?',
      a: 'Yes. Friday ranks the top candidates with clear reasons from recent commits and PRs so you can assign with a single click.'
    }
  ];

  useEffect(() => {
    const fast = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fast) {
      setStepStage(4);
      return;
    }
    setStepStage(0);
    const t1 = setTimeout(() => setStepStage(1), 250);
    const t2 = setTimeout(() => setStepStage(2), 900);
    const t3 = setTimeout(() => setStepStage(3), 1550);
    const t4 = setTimeout(() => setStepStage(4), 2150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [selectedTicket]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsVideoModalOpen(false);
    };
    if (isVideoModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isVideoModalOpen]);

  return (
    <article className="wrap fp">
      <Link className="back" to="/">&larr; Back to Hora</Link>

      <div className="hd">
        <p className="eye">Friday AI</p>
        <h1>Every ticket, routed to the right person.</h1>
        <p className="lead">
          Friday reads each new ticket, maps it to your code, and suggests who should own it. Pick a ticket to see it work.
        </p>
        <div className="cta" style={{ marginTop: '24px' }}>
          <a className="btn w" href="https://app.hora.team">Get started</a>
          <button
            type="button"
            className="btn"
            onClick={() => setIsVideoModalOpen(true)}
          >
            <PlayCircle size={16} /> Watch Friday in Action
          </button>
        </div>
      </div>

      {/* Interactive HTML Friday Routing Demo */}
      <div className="fd">
        <div className="inb">
          <h4>NEW TICKETS</h4>
          {Object.entries(fridayDemoTickets).map(([k, item]) => {
            const isAssigned = !!assignedMap[k];
            const topCand = item.c[0];
            return (
              <button
                key={k}
                type="button"
                className="ti"
                aria-pressed={selectedTicket === k}
                onClick={() => setSelectedTicket(k)}
              >
                <span className="id">{item.id}</span>
                <span className="tt">{item.t}</span>
                <span className="m">
                  <span className={`chip ${isAssigned ? 'ok' : ''}`}>
                    {isAssigned ? 'assigned' : 'unassigned'}
                  </span>
                  {isAssigned && (
                    <span className="av" style={{ background: topCand[1], margin: 0 }}>
                      {topCand[0]}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pn" aria-live="polite">
          <h4>FRIDAY</h4>
          {(() => {
            const d = fridayDemoTickets[selectedTicket];
            const isAssigned = !!assignedMap[selectedTicket];
            return (
              <>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--dim)' }}>{d.id}</div>
                <p style={{ margin: '2px 0 14px', fontWeight: 600 }}>{d.t}</p>
                <div>
                  {demoSteps.map((s, idx) => {
                    const isOn = stepStage >= idx + 1;
                    const isDone = stepStage >= idx + 2 || (idx === 2 && stepStage >= 4);
                    return (
                      <div key={s} className={`stp ${isOn ? 'on' : ''} ${isDone ? 'dn' : ''}`}>
                        <i>{isDone ? '✓' : ''}</i>
                        {s}
                      </div>
                    );
                  })}
                </div>
                {stepStage >= 4 && (
                  <div style={{ marginTop: '14px' }}>
                    {d.c.map((c, i) => (
                      <div key={c[2]} className={`cand ${i === 0 ? 'top' : ''}`}>
                        <span className="av" style={{ background: c[1] }}>{c[0]}</span>
                        <div>
                          <b>{c[2]}</b>
                          <span className="w">{c[3]}</span>
                        </div>
                        <em>{c[4]} match</em>
                      </div>
                    ))}
                    {isAssigned ? (
                      <span className="chip ok" style={{ marginTop: '14px', fontSize: '0.8rem' }}>
                        Assigned to {d.c[0][2]}
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="btn w"
                        style={{ marginTop: '14px' }}
                        onClick={() => setAssignedMap((prev) => ({ ...prev, [selectedTicket]: true }))}
                      >
                        Assign to {d.c[0][2]}
                      </button>
                    )}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </div>

      {/* 7-Step Interactive Storyboard */}
      <section className="fp-sec" style={{ paddingTop: '48px' }}>
        <Suspense fallback={<div style={{ minHeight: '400px', background: 'var(--bg)' }} />}>
          <FridayStoryboard
            scenes={FRIDAY_TECHNICAL_SCENES}
            heading="The Deterministic Engine in Action"
            subtitle="Follow ticket HOR-214 through Friday's complete seven-step evaluation pipeline, from manifest inspection to automated standup reporting."
            badge="Interactive Pipeline Simulation"
            showArticleLink={false}
          />
        </Suspense>
      </section>

      {/* 3-Step Strip */}
      <div className="steps" style={{ marginTop: '44px' }}>
        <div className="step">
          <div className="n">01</div>
          <h3>Reads the ticket</h3>
          <p>Friday looks at the ticket and the files it is likely to touch.</p>
        </div>
        <div className="step">
          <div className="n">02</div>
          <h3>Maps it to your code</h3>
          <p>It finds who recently changed and reviewed that part of the code.</p>
        </div>
        <div className="step">
          <div className="n">03</div>
          <h3>Suggests an owner</h3>
          <p>You get a ranked suggestion with reasons, and you assign with one click.</p>
        </div>
      </div>

      {/* Six Signals */}
      <section className="fp-sec">
        <p className="eye">Signals</p>
        <h2>Six deterministic engineering signals.</h2>
        <p className="sec-p">Every score is computed in memory from verified repository signals and sprint headroom.</p>
        <div className="fp-grid">
          {factors.map((f) => (
            <div key={f.name} className="bc">
              <div className="fp-card-top">
                <h3>{f.name}</h3>
                <span className="chip pr">{f.role}</span>
              </div>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Policy Gates */}
      <section className="fp-sec">
        <p className="eye">Safety architecture</p>
        <h2>Five policy gates.</h2>
        <p className="sec-p">Tickets flow through graded risk gates that sort safe issues forward and halt blockers for human sign-off.</p>
        <div className="fp-gates">
          {policyGates.map((g) => (
            <div key={g.title} className="bc">
              <h3>{g.title}</h3>
              <span className="chip" style={{ marginBottom: '10px', alignSelf: 'flex-start' }}>{g.threshold}</span>
              <p>{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="fp-sec faqw">
        <p className="eye">FAQ</p>
        <h2>Questions about Friday.</h2>
        <div style={{ marginTop: '28px' }}>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="cta" style={{ marginTop: '24px' }}>
        <a className="btn w" href="https://app.hora.team">Get started</a>
        <Link className="btn" to="/#dora">See DORA metrics</Link>
      </div>

      {/* Video Popup Modal */}
      {isVideoModalOpen && (
        <div
          className="friday-video-modal-backdrop"
          onClick={() => setIsVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="How Friday AI Works Demo Video"
        >
          <div
            className="friday-video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="friday-video-modal-header">
              <span>How Friday AI Works — Overview</span>
              <button
                type="button"
                className="friday-video-modal-close"
                onClick={() => setIsVideoModalOpen(false)}
                aria-label="Close video popup"
              >
                <X size={16} />
              </button>
            </div>
            <div className="friday-video-modal-player">
              <iframe
                src="https://player.cloudinary.com/embed/?cloud_name=dwo8ge51h&public_id=gemini_generated_video_4280f0dc_qnkard&autoplay=true"
                width="854"
                height="480"
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                title="How Friday AI Works Video"
              />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
