import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, X } from 'lucide-react';
import './styles/HoraServicesIntro.scss';

export default function HoraServicesIntro() {
  const [merged, setMerged] = useState(false);
  const [toastOn, setToastOn] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  // Hero: PR #481 merge moves HRA-212 to Done on loop
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;

    let t1, t2, t3;
    const runCycle = () => {
      setToastOn(true);
      t1 = setTimeout(() => setMerged(true), 900);
      t2 = setTimeout(() => setToastOn(false), 3600);
      t3 = setTimeout(() => setMerged(false), 7500);
    };

    const startTimeout = setTimeout(runCycle, 1800);
    const interval = setInterval(runCycle, 11000);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('.revamp-landing .rv');
    if ('IntersectionObserver' in window && !rm) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      els.forEach((el) => el.classList.add('in'));
    }
  }, []);

  const movingTicket = (
    <div className="tk" key="hra-212">
      <div className="id">HRA-212</div>
      <p>Deploy frequency on dashboard</p>
      <div className="m">
        <span className={`chip ${merged ? 'ok' : 'pr'}`}>
          {merged ? 'deployed' : 'PR #481 open'}
        </span>
        <span className="av" style={{ background: '#6ee7b7', margin: 0 }}>K</span>
      </div>
    </div>
  );

  return (
    <div className="revamp-landing">
      {/* Hero */}
      <header className="hero" id="top">
        <div className="wrap">
          <Link className="pill" to="/friday">
            <b>New</b> Friday AI ticket routing &rarr;
          </Link>
          <h1>Sprint planning that runs on your commits.</h1>
          <p className="lead">
            Hora turns your commits, PRs and deploys into a living sprint board. GitHub-native planning, DORA metrics and Friday AI ticket routing for engineering teams.
          </p>
          <div className="cta">
            <a className="btn w" href="https://app.hora.team">Get started</a>
            <button type="button" className="btn" onClick={() => setIsDemoOpen(true)}>
              <PlayCircle size={16} /> Watch demo
            </button>
            <a className="btn" href="#how">See how it works</a>
          </div>

          <div className="win" aria-label="Hora sprint board preview">
            <div className="wbar">
              <div className="dots"><i /><i /><i /></div>
              <span className="t">Sprint 14</span>
              <span>Apr 6 to Apr 19</span>
              <div className="sp">
                <span className="av" style={{ background: '#a5b4fc' }}>A</span>
                <span className="av" style={{ background: '#6ee7b7' }}>K</span>
                <span className="av" style={{ background: '#fcd34d' }}>V</span>
              </div>
            </div>
            <div className="board">
              <div className="col">
                <h4>TO DO <span>2</span></h4>
                <div className="tk">
                  <div className="id">HRA-218</div>
                  <p>Rate limit the webhook receiver</p>
                  <div className="m">
                    <span className="chip">no branch</span>
                    <span className="av" style={{ background: '#fcd34d', margin: 0 }}>V</span>
                  </div>
                </div>
                <div className="tk">
                  <div className="id">HRA-219</div>
                  <p>Export sprint report as CSV</p>
                  <div className="m">
                    <span className="chip">no branch</span>
                    <span className="av" style={{ background: '#a5b4fc', margin: 0 }}>A</span>
                  </div>
                </div>
              </div>

              <div className="col">
                <h4>IN PROGRESS <span>2</span></h4>
                <div className="tk">
                  <div className="id">HRA-214</div>
                  <p>Cycle time chart by repository</p>
                  <div className="m">
                    <span className="chip pr">feat/cycle-time</span>
                    <span className="av" style={{ background: '#6ee7b7', margin: 0 }}>K</span>
                  </div>
                </div>
                <div className="tk">
                  <div className="id">HRA-215</div>
                  <p>Sync labels from GitHub issues</p>
                  <div className="m">
                    <span className="chip pr">3 commits</span>
                    <span className="av" style={{ background: '#a5b4fc', margin: 0 }}>A</span>
                  </div>
                </div>
              </div>

              <div className="col">
                <h4>IN REVIEW <span>{merged ? 0 : 1}</span></h4>
                {!merged && movingTicket}
              </div>

              <div className="col">
                <h4>DONE <span>{merged ? 3 : 2}</span></h4>
                {merged && movingTicket}
                <div className="tk">
                  <div className="id">HRA-209</div>
                  <p>Handle force pushes on sync</p>
                  <div className="m">
                    <span className="chip ok">deployed</span>
                    <span className="av" style={{ background: '#fcd34d', margin: 0 }}>V</span>
                  </div>
                </div>
                <div className="tk">
                  <div className="id">HRA-210</div>
                  <p>Sprint goal on board header</p>
                  <div className="m">
                    <span className="chip ok">deployed</span>
                    <span className="av" style={{ background: '#a5b4fc', margin: 0 }}>A</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={`toast ${toastOn ? 'on' : ''}`}>
              <span className="d" />
              <span><code>PR #481</code> merged. HRA-212 moved to Done.</span>
            </div>
          </div>
        </div>
      </header>

      {/* How it works */}
      <section id="how">
        <div className="wrap">
          <p className="eye rv">How it works</p>
          <h2 className="rv">Nobody updates a ticket by hand.</h2>
          <p className="sec-p rv">Your team already leaves the status of its work in GitHub. Hora reads it.</p>
          <div className="steps rv">
            <div className="step">
              <div className="n">01</div>
              <h3>Connect GitHub</h3>
              <p>Install the app on your org. Repositories, branches and pull requests map to your projects.</p>
            </div>
            <div className="step">
              <div className="n">02</div>
              <h3>Ship like usual</h3>
              <p>Reference a ticket in a branch, commit or PR. No new habits, no status meetings.</p>
            </div>
            <div className="step">
              <div className="n">03</div>
              <h3>The board updates itself</h3>
              <p>Commits, reviews, merges and deploys move tickets and feed your delivery metrics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eye rv">Features</p>
          <h2 className="rv">Planning, metrics and routing in one place.</h2>
          <p className="sec-p rv">Everything an engineering team needs to run a sprint, without leaving the code.</p>
          <div className="bento">
            <div className="bc s4 rv">
              <h3>DORA metrics, built in</h3>
              <p>Deployment frequency, lead time, change failure rate and time to restore, calculated from your real PRs and deploys.</p>
              <div className="fill">
                <div className="kpis">
                  <div className="kpi">
                    <small>Deploy frequency</small>
                    <b>3.8/day</b>
                    <svg viewBox="0 0 100 26" preserveAspectRatio="none">
                      <polyline fill="none" stroke="#818cf8" strokeWidth="2" points="0,20 14,16 28,18 42,10 56,12 70,6 84,8 100,3" />
                    </svg>
                  </div>
                  <div className="kpi">
                    <small>Lead time</small>
                    <b>5.2h</b>
                    <svg viewBox="0 0 100 26" preserveAspectRatio="none">
                      <polyline fill="none" stroke="#34d399" strokeWidth="2" points="0,6 14,8 28,5 42,12 56,14 70,13 84,18 100,20" />
                    </svg>
                  </div>
                  <div className="kpi">
                    <small>Change failure</small>
                    <b>4%</b>
                    <svg viewBox="0 0 100 26" preserveAspectRatio="none">
                      <polyline fill="none" stroke="#34d399" strokeWidth="2" points="0,12 14,14 28,10 42,16 56,15 70,18 84,17 100,21" />
                    </svg>
                  </div>
                  <div className="kpi">
                    <small>Time to restore</small>
                    <b>38m</b>
                    <svg viewBox="0 0 100 26" preserveAspectRatio="none">
                      <polyline fill="none" stroke="#fbbf24" strokeWidth="2" points="0,10 14,6 28,12 42,9 56,15 70,12 84,16 100,14" />
                    </svg>
                  </div>
                </div>
                <div className="note">Sample data</div>
              </div>
            </div>

            <div className="bc s2 rv">
              <h3><Link to="/friday">Friday routes tickets &rarr;</Link></h3>
              <p>New tickets get a suggested owner based on who knows that code.</p>
              <div className="fill rt">
                <div className="id">HRA-221</div>
                <p>Fix pagination in audit log</p>
                <div className="sug">
                  <span className="av" style={{ background: '#6ee7b7' }}>K</span>
                  <span>Suggested: Kashika</span>
                  <em>92% match</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DORA metrics */}
      <section id="dora" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eye rv">DORA metrics</p>
          <h2 className="rv">Measured straight from git.</h2>
          <p className="sec-p rv">Hora is GitHub-native. Branches, PRs and reviews are first-class, with no sync scripts and no copy-pasting links. This is the whole setup.</p>
          <div className="dsplit rv">
            <div className="bc">
              <h3>Git setup</h3>
              <p>Four steps, and your team already does most of them.</p>
              <ol className="gs">
                <li>Install the Hora GitHub app on your org.</li>
                <li>Name branches after tickets.</li>
                <li>Open PRs and request reviews as usual.</li>
                <li>Send deploy events to Hora.</li>
              </ol>
            </div>
            <div className="bc">
              <h3>What your team types</h3>
              <p>Name the branch after the ticket and Hora does the rest.</p>
              <div className="fill term">
                <div><i>$</i>git switch -c <span className="hl">feat/HRA-214-cycle-time</span></div>
                <div className="cm"># ticket moves to In progress</div>
                <div><i>$</i>git commit -m "HRA-214: cycle time chart"</div>
                <div><i>$</i>gh pr create --fill</div>
                <div className="cm"># ticket moves to In review</div>
              </div>
            </div>
          </div>

          <div className="bc rv" style={{ marginTop: 14 }}>
            <h3>From commit to Done</h3>
            <p>Every step of delivery has a place on the board, and each one is automatic. The same events feed your DORA metrics.</p>
            <div className="fill flow">
              <div className="node">
                <span className="mono">COMMIT</span>
                <b>Branch pushed</b>
                <span className="s">Ticket to In progress. Lead time starts.</span>
              </div>
              <div className="node">
                <span className="mono">PR</span>
                <b>Review requested</b>
                <span className="s">Ticket to In review</span>
              </div>
              <div className="node">
                <span className="mono">MERGE</span>
                <b>PR merged</b>
                <span className="s">Ticket to Done</span>
              </div>
              <div className="node act">
                <span className="mono">DEPLOY</span>
                <b>Shipped</b>
                <span className="s">Lead time ends. Counts toward deploy frequency, change failure rate and time to restore.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section id="teams" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eye rv">Who it’s for</p>
          <h2 className="rv">One source of truth for the whole team.</h2>
          <p className="sec-p rv">Everyone sees the same board, and it comes from the same place: your repository.</p>
          <div className="steps rv">
            <div className="step">
              <div className="n">Engineering managers</div>
              <h3>Delivery health at a glance</h3>
              <p>Track DORA metrics and sprint progress without asking anyone for an update.</p>
            </div>
            <div className="step">
              <div className="n">Developers</div>
              <h3>Stay in your PRs</h3>
              <p>Name the branch after the ticket and keep coding. The board follows your work.</p>
            </div>
            <div className="step">
              <div className="n">Team leads</div>
              <h3>Plan from real throughput</h3>
              <p>Plan the next sprint from what your team actually shipped in the last one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap faqw">
          <h2>Questions, answered.</h2>
          <div style={{ marginTop: 32 }}>
            <details>
              <summary>What is Hora?</summary>
              <p>Hora is an engineering management platform that brings project management, sprint planning, GitHub activity, engineering analytics, and AI-powered insights together in one place. It helps engineering teams plan work, track progress, understand performance, and make better decisions.</p>
            </details>
            <details>
              <summary>What can we do with Hora?</summary>
              <p>Manage projects, organize tickets, plan sprints, collaborate with your team, monitor engineering metrics, and use AI-powered assistance to streamline everyday workflows.</p>
            </details>
            <details>
              <summary>How does Hora integrate with GitHub?</summary>
              <p>Hora connects with GitHub to bring repository activity, commits, pull requests, and deployment-related information into your engineering workflow. Teams can link branches and pull requests to tickets, making development progress easier to track.</p>
            </details>
            <details>
              <summary>Which engineering metrics does Hora track?</summary>
              <p>Hora supports the four DORA metrics: Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Time to Restore Service. These metrics help teams understand delivery performance and identify opportunities for improvement.</p>
            </details>
            <details>
              <summary>What is Friday AI?</summary>
              <p>Friday is Hora's AI-powered project manager. It helps teams understand project context, work with tickets, analyze sprint progress, and get intelligent recommendations for task assignment and project execution.</p>
            </details>
            <details>
              <summary>Does Hora support automatic ticket assignment?</summary>
              <p>Yes. Hora's auto-assignment capabilities help identify suitable team members based on factors such as skills, domain knowledge, previous experience, workload, and availability. Teams can configure assignment strategies and approval workflows.</p>
            </details>
            <details>
              <summary>Can we customize project workflows?</summary>
              <p>Yes. Projects can have their own workflows, ticket types, priorities, labels, and project rules. Teams can configure automation such as ticket assignment and what happens to unfinished tickets when a sprint is completed.</p>
            </details>
            <details>
              <summary>Can we connect AI coding assistants to Hora?</summary>
              <p>Yes. Hora supports MCP connectivity, allowing compatible AI clients such as Claude, Codex, and Antigravity to interact with Hora's project context and supported tools.</p>
            </details>
            <details>
              <summary>Do we need to change how our engineering team works?</summary>
              <p>No. Hora is designed to fit into your existing development workflow. You can continue using your familiar GitHub processes while bringing project tracking, analytics, and AI assistance into a unified workspace.</p>
            </details>
            <details>
              <summary>Who is Hora built for?</summary>
              <p>Hora is designed for software engineering teams, developers, project managers, engineering leaders, and organizations that want better visibility into project execution and software delivery performance.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="start" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="final rv">
            <h2>Run your next sprint on what your team actually ships.</h2>
            <p>Connect GitHub and see your board fill itself in.</p>
            <div className="cta">
              <a className="btn w" href="https://app.hora.team">Get started</a>
              <a className="btn" href="#features">Explore features</a>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Modal */}
      {isDemoOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 17, 23, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px'
          }}
          onClick={() => setIsDemoOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Hora Demo Video"
        >
          <div
            style={{
              background: '#000',
              borderRadius: '16px',
              overflow: 'hidden',
              width: '100%',
              maxWidth: '840px',
              position: 'relative',
              border: '1px solid rgba(255,255,255,0.12)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsDemoOpen(false)}
              aria-label="Close demo"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255, 255, 255, 0.16)',
                border: 'none',
                color: '#fff',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
            >
              <X size={16} />
            </button>
            <iframe
              src="https://player.cloudinary.com/embed/?cloud_name=dwo8ge51h&public_id=https_rescloudinarycom_dwo_asszx6"
              width="640"
              height="360"
              style={{ height: 'auto', width: '100%', aspectRatio: '640 / 360', display: 'block', border: 'none' }}
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              title="Hora Demo Video"
            />
          </div>
        </div>
      )}
    </div>
  );
}
