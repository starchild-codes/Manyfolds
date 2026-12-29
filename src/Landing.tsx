import { useEffect, useState } from 'react'
import './ManyfoldsLanding.css'

const introSeenKey = 'manyfolds:brand-intro:v1'

function shouldShowIntro() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return window.sessionStorage.getItem(introSeenKey) !== 'seen' } catch { return true }
}

const interestExamples = [
  ['Psychology + computing', 'People, behaviour, and technology.'],
  ['History + chemistry', 'Research, science, and public impact.'],
  ['Economics + design', 'Creative, commercial, and product pathways.'],
]

const processSteps = [
  'Add a student or import the school roster.',
  'Record the diagnostic together during a guidance meeting.',
  'Generate an AI roadmap and review the evidence.',
  'Agree next actions and track follow-ups over time.',
]

function FoldMark({ large = false }: { large?: boolean }) {
  return (
    <svg
      className={large ? 'fold-mark fold-mark-large' : 'fold-mark'}
      viewBox="0 0 72 72"
      role="img"
      aria-label="Manyfolds branching pathways symbol"
    >
      <path className="branch-route branch-route-top" d="M8 36h13c5 0 7-2 11-7l11-11c3-3 6-4 11-4h11" />
      <path className="branch-route branch-route-middle" d="M8 36h57" />
      <path className="branch-route branch-route-bottom" d="M8 36h13c5 0 7 2 11 7l11 11c3 3 6 4 11 4h11" />
      <circle className="branch-origin" cx="8" cy="36" r="5" />
      <circle className="branch-end branch-end-top" cx="65" cy="14" r="3.5" />
      <circle className="branch-end branch-end-middle" cx="65" cy="36" r="3.5" />
      <circle className="branch-end branch-end-bottom" cx="65" cy="58" r="3.5" />
    </svg>
  )
}

export function Wordmark({ withMark = true }: { withMark?: boolean }) {
  return (
    <span className="manyfolds-lockup">
      {withMark && <FoldMark />}
      <span className="manyfolds-wordmark" aria-label="Manyfolds">
        many<span>folds</span>
      </span>
    </span>
  )
}

function PossibilityMap() {
  return (
    <div className="possibility-map" aria-label="Profile signals combine into three career directions">
      <svg viewBox="0 0 560 520" aria-hidden="true">
        <defs>
          <marker id="arrow-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10Z" fill="#92b79f" />
          </marker>
          <marker id="arrow-one" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10Z" fill="#b7d6a7" />
          </marker>
          <marker id="arrow-two" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10Z" fill="#8fbda7" />
          </marker>
          <marker id="arrow-three" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10Z" fill="#69a18b" />
          </marker>
        </defs>
        <path className="signal-route" d="M72 104C100 145 180 159 242 226" />
        <path className="signal-route" d="M176 87C198 142 229 167 262 219" />
        <path className="signal-route" d="M280 80V211" />
        <path className="signal-route" d="M384 87C361 142 331 167 298 219" />
        <path className="signal-route" d="M489 104C460 145 381 159 318 226" />
        <path className="outcome-route outcome-one" d="M251 294C214 330 149 344 103 401" />
        <path className="outcome-route outcome-two" d="M280 302V401" />
        <path className="outcome-route outcome-three" d="M309 294C346 330 411 344 457 401" />
      </svg>

      <div className="map-step map-step-inputs"><b>1</b><span>Profile signals</span></div>
      <span className="map-label source source-one"><small>Interest</small><b>Psychology</b></span>
      <span className="map-label source source-two"><small>Subject</small><b>Computing</b></span>
      <span className="map-label source source-three"><small>Skill</small><b>Research</b></span>
      <span className="map-label source source-four"><small>Context</small><b>Location + budget</b></span>
      <span className="map-label source source-five"><small>Priority</small><b>People-focused</b></span>

      <div className="map-centre">
        <small>2 · Combined</small>
        <strong>Student profile</strong>
        <span>Interests + skills + context</span>
      </div>

      <div className="map-step map-step-results"><b>3</b><span>Directions to explore</span></div>
      <article className="map-result result-one">
        <small>01 · explore</small>
        <strong>UX research</strong>
        <span>People + technology</span>
      </article>
      <article className="map-result result-two">
        <small>02 · explore</small>
        <strong>Cognitive science</strong>
        <span>Mind + computation</span>
      </article>
      <article className="map-result result-three">
        <small>03 · new link</small>
        <strong>Behavioural data</strong>
        <span>Patterns + impact</span>
      </article>
    </div>
  )
}

export default function Landing({ openDashboard }: { openDashboard: () => void }) {
  const [showOpening, setShowOpening] = useState(shouldShowIntro)

  useEffect(() => {
    if (!showOpening) return
    try { window.sessionStorage.setItem(introSeenKey, 'seen') } catch { /* Storage is optional for this decorative intro. */ }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dismiss = () => setShowOpening(false)
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss() }
    const onMotion = () => { if (motion.matches) dismiss() }
    onMotion()
    const timer = window.setTimeout(dismiss, 1750)
    window.addEventListener('keydown', onKey)
    motion.addEventListener('change', onMotion)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      motion.removeEventListener('change', onMotion)
    }
  }, [showOpening])

  return (
    <div className="manyfolds-landing" onFocusCapture={event => {
      if (showOpening && !(event.target as HTMLElement).closest('.manyfolds-opening')) setShowOpening(false)
    }}>
      {showOpening && <div className="manyfolds-opening" aria-label="Manyfolds opening animation">
        <div className="opening-stage" aria-hidden="true">
          <FoldMark large />
          <div><Wordmark withMark={false} /><p>possibilities, unfolded.</p></div>
        </div>
        <div className="opening-paths" aria-hidden="true"><i /><i /><i /></div>
        <button type="button" className="opening-skip" onClick={() => setShowOpening(false)}>Skip animation <span aria-hidden="true">↗</span></button>
      </div>}
      <a className="landing-skip" href="#main-content">Skip to content</a>
      <header className="manyfolds-nav">
        <a href="/" className="wordmark-link">
          <Wordmark />
        </a>
        <nav aria-label="Main navigation">
          <a href="/demo">Try the demo</a><a href="/project">The project</a>
          <a href="/how-it-works">How it works</a><a href="/for-schools">For schools</a>
        </nav>
        <button type="button" className="nav-sign-in" onClick={openDashboard}>
          Staff sign in
        </button>
      </header>

      <main id="main-content">
        <section className="manyfolds-hero">
          <div className="hero-copy">
            <p className="eyebrow">Career guidance for schools</p>
            <h1>
              More than one interest.
              <em>More than one way forward.</em>
            </h1>
            <p className="hero-lead">
              Turn a student’s interests into a conversation, a reviewed AI roadmap,
              and a practical next step. Manyfolds helps school counsellors keep
              student context, decisions, and follow-ups connected.
            </p>
            <div className="hero-actions">
              <a className="demo-primary" href="/demo">Try the interactive demo <span aria-hidden="true">↗</span></a>
              <a href="/project">About the project</a>
            </div>
            <p className="hero-demo-note">A student-built project. Explore with fictional records, no account needed.</p>
            <a className="landing-presentation-link" href="/demo?present=1">Present Manyfolds <span aria-hidden="true">↗</span></a>
            <p className="hero-proof">
              Whole-student signals <i /> Connected pathways <i /> Realistic trade-offs
            </p>
          </div>

          <div className="pathway-preview" aria-label="Example personalised pathway">
            <div className="preview-heading">
              <div>
                <span>Personalisation · worked example</span>
                <strong>How one profile becomes three directions.</strong>
              </div>
              <span className="preview-status"><i /> Example</span>
            </div>
            <PossibilityMap />
          </div>
        </section>

        <section className="manyfolds-statement">
          <p>Students are more complicated than one stream.</p>
          <h2>
            Different interests can belong together. Manyfolds keeps those combinations
            visible—without pretending there is one perfect answer.
          </h2>
        </section>

        <section className="manyfolds-examples">
          <div className="section-heading">
            <p className="eyebrow">Where interests can meet</p>
            <h2>From scattered interests to connected possibilities.</h2>
          </div>
          <div className="example-grid">
            {interestExamples.map(([title, description], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="example-demo-link" href={'/demo?profile='+['psychology','environment','enterprise'][index]}>
                  Explore this combination <b aria-hidden="true">↗</b>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="manyfolds-process" id="how">
          <div>
            <p className="eyebrow">A clearer process</p>
            <h2>From what matters to what’s possible.</h2>
            <p>
              A pathway is not a verdict. It is a set of informed options you can
              compare, test, and change.
            </p>
          </div>
          <ol>
            {processSteps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="manyfolds-counsellor" id="counsellors">
          <div>
            <p className="eyebrow">For counsellors</p>
            <h2>More context. Less fragmented guidance.</h2>
            <p>
              Review profile signals, compare pathways, and keep the next useful step
              visible for every student.
            </p>
            <button type="button" onClick={openDashboard}>
              Explore the counsellor workspace
            </button>
          </div>
          <aside>
            <span>Student context</span>
            <div>
              <b>Interests</b>
              <b>Academic fit</b>
              <b>Eligibility</b>
              <b>Priorities</b>
            </div>
            <p>One connected guidance view.</p>
          </aside>
        </section>

        <section className="manyfolds-close">
          <p className="eyebrow">Manyfolds</p>
          <h2>Your future does not have to fit into one box.</h2>
          <button type="button" onClick={openDashboard}>
            Staff sign in <span>↗</span>
          </button>
        </section>
      </main>

      <footer className="manyfolds-footer">
        <Wordmark />
        <p>A student-built project. More than one way forward.</p><nav aria-label="More about Manyfolds"><a href="/demo">Interactive demo</a><a href="/project">The project</a><a href="/impact">Impact</a><a href="/resources">Resources</a><a href="/privacy">Privacy and data safety</a><a href="/contact">Contact</a></nav>
        <button type="button" onClick={openDashboard}>
          For counsellors
        </button>
      </footer>
    </div>
  )
}
