import { Link } from 'react-router-dom';
import ProjectPager from '../components/ProjectPager';

const techBadges = [
  'Oracle B2C Service Platform',
  'PHP / HTML5',
  'CSS3 (Flexbox)',
  'WCAG 2.1 AA Compliance',
  'Keyboard Focus Management',
  'Internal Gov System',
];

const constraints = [
  {
    label: 'Challenge',
    text: "The platform ran on Oracle B2C Service, where rigid global stylesheets and widget templates were shared across multiple government agency pages. Applying standard global CSS changes risked breaking external system pages.",
  },
  {
    label: 'Engineered Solution',
    text: "Implemented strict Scoped Inline CSS and isolated style structures. This completely prevented global CSS pollution while delivering a modern, responsive UI without altering the underlying core Oracle B2C architecture.",
  },
];

const accessibilityPoints = [
  {
    label: 'Challenge',
    text: "Oracle B2C's auto-generated DOM relied heavily on deeply nested <div> containers rather than native semantic HTML tags, making standard accessibility patterns unreliable.",
  },
  {
    label: 'Engineered Solution',
    text: "Overcame DOM limitations by engineering a robust Keyboard Focus Management system. Applied custom, high-visibility :focus-visible outlines and re-sequenced tab orders, guaranteeing full WCAG 2.1 AA keyboard accessibility across authentication gateways.",
  },
];

const flexboxPoints = [
  {
    title: 'Flexbox Layouts',
    body: 'Built lightweight, flexible Flexbox layout patterns ensuring seamless viewport scaling between mobile devices and desktop monitors — without relying on JavaScript or Oracle widget resize hooks.',
  },
  {
    title: 'Live Testbed Deployment',
    body: 'Deployed a dedicated Front-End Live Test Site to gather direct, real-time qualitative feedback from key operational users and stakeholders prior to final production deployment.',
  },
];

const riskPoints = [
  {
    title: 'Oracle B2C Rollback & Commit History',
    body: "Utilised Oracle B2C's built-in Customer Portal administration suite to record commit messages and track structural revisions for every CSS and PHP widget update — maintaining a clear, auditable change history.",
    icon: 'history',
  },
  {
    title: 'Staging-to-Production Pipeline',
    body: 'Executed all custom styling and DOM modifications in the dedicated Oracle B2C Test/Staging environment first, ensuring seamless rollback capabilities before promoting changes to Production.',
    icon: 'pipeline',
  },
  {
    title: 'Quarterly Upgrade Safeguard',
    body: "Maintained structured revision logs to guarantee compatibility and smooth rollback pathways during Oracle's quarterly platform framework updates.",
    icon: 'shield',
  },
];

const impacts = [
  { label: '100% WCAG 2.1 AA Keyboard Pass Rate', icon: 'shield' },
  { label: 'Zero Style Conflicts with Legacy Core', icon: 'lock' },
  { label: 'Seamless Multi-Device Layout Transition', icon: 'devices' },
  { label: 'Oracle B2C Native Rollback & Staging Verified', icon: 'check' },
];

const focusCode = `/* Custom high-visibility focus ring — WCAG 2.1 AA */
:focus-visible {
  outline: 3px solid #64ffda;
  outline-offset: 3px;
  border-radius: 4px;
}

/* Suppress default for mouse users only */
:focus:not(:focus-visible) {
  outline: none;
}

/* Logical tab-order override for Oracle widget nesting */
[data-auth-step="primary"] { order: 1; }
[data-auth-step="secondary"] { order: 2; }
[data-auth-step="help"]    { order: 3; }

/* High-contrast interactive state */
.oracle-btn:focus-visible {
  box-shadow: 0 0 0 3px rgba(100, 255, 218, 0.4);
  transition: box-shadow 0.15s ease;
}`;

function RiskIcon({ type }) {
  const cls = 'h-4 w-4 text-green';
  if (type === 'history') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
  if (type === 'pipeline') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8.25V18a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18V8.25m-18 0V6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v2.25m-18 0h18M5.25 6h.008v.008H5.25V6zm4.5 0h.008v.008h-.008V6zm4.5 0h.008v.008h-.008V6z" />
    </svg>
  );
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function ImpactIcon({ type }) {
  const cls = 'h-5 w-5 text-green';
  if (type === 'shield') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
  if (type === 'lock') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
  if (type === 'devices') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
    </svg>
  );
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ConstraintCard({ label, text, variant = 'challenge' }) {
  const isChallenge = variant === 'challenge';
  return (
    <div className={`rounded-xl border p-5 ${isChallenge ? 'border-red-400/20 bg-red-900/10' : 'border-green/20 bg-green/[0.05]'}`}>
      <p className={`mb-2 font-mono text-[10px] uppercase tracking-widest ${isChallenge ? 'text-red-400' : 'text-green'}`}>
        {label}
      </p>
      <p className="text-sm leading-relaxed text-slate sm:text-base">{text}</p>
    </div>
  );
}

export default function TippsWebDevCaseStudy() {
  return (
    <article className="animate-fade-in py-8 sm:py-10">
      <Link
        to="/web-dev"
        className="inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
      >
        <span aria-hidden>←</span> Back to Web Dev Projects
      </Link>

      {/* ── Header ── */}
      <header className="mt-8 border-b border-navy-lighter/50 pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">Featured Web Dev Case Study</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
          Front-End Engineering & Legacy Modernization for TIPPS
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
          Overcoming Oracle B2C Service legacy framework constraints to engineer accessible, responsive,
          and user-tested web interfaces.
        </p>

        {/* NDA badge */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2">
          <span aria-hidden>🔒</span>
          <p className="text-xs leading-snug text-amber-300">
            Proprietary Internal System — Code snippets and architecture abstracted for NDA compliance
          </p>
        </div>

        {/* Tech badges */}
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {techBadges.map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-navy-lighter/60 bg-navy-light/50 px-3 py-1 font-mono text-xs text-slate-light"
            >
              {badge}
            </li>
          ))}
        </ul>
      </header>

      {/* ── Section 1: Enterprise Constraints ── */}
      <section className="border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">01 — Constraints</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Enterprise Framework Constraints
        </h2>
        <p className="mt-1 font-mono text-sm text-slate">Oracle B2C Service / RightNow</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Rigid global stylesheets and widget templates were shared across multiple government agency pages,
          making any standard CSS modification a high-risk operation.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <ConstraintCard label="Challenge" text={constraints[0].text} variant="challenge" />
          <ConstraintCard label="Engineered Solution" text={constraints[1].text} variant="solution" />
        </div>

        {/* Callout card */}
        <div className="mt-6 rounded-xl border border-green/20 bg-green/[0.04] p-5">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-green">
            Why Oracle B2C Integration Matters
          </p>
          <p className="text-sm leading-relaxed text-slate sm:text-base">
            Modifying highly integrated enterprise CMS platforms requires deep style isolation and risk
            management to maintain system stability. A single leaked global selector can cascade into
            broken layouts across unrelated agency portals.
          </p>
        </div>
      </section>

      {/* ── Section 2: Keyboard Nav & Accessibility ── */}
      <section className="border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">02 — Accessibility</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Keyboard Navigation & Accessibility Engineering
        </h2>
        <p className="mt-1 font-mono text-sm text-slate">WCAG 2.1 AA</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Deeply nested auto-generated DOM structures from Oracle B2C made standard semantic HTML patterns
          unreliable — requiring a purpose-built accessibility layer.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <ConstraintCard label="Challenge" text={accessibilityPoints[0].text} variant="challenge" />
          <ConstraintCard label="Engineered Solution" text={accessibilityPoints[1].text} variant="solution" />
        </div>

        {/* Code snippet block */}
        <div className="mt-8 overflow-hidden rounded-xl border border-navy-lighter/60">
          {/* Terminal chrome */}
          <div className="flex items-center gap-2 border-b border-navy-lighter/60 bg-navy-light/70 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/70" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-green/50" aria-hidden />
            <p className="ml-3 font-mono text-xs text-slate">wcag-focus-management.css</p>
            <span className="ml-auto rounded bg-green/10 px-2 py-0.5 font-mono text-[10px] text-green">
              NDA abstracted
            </span>
          </div>
          <pre className="overflow-x-auto bg-[#0d1b2a] p-5 text-xs leading-relaxed sm:text-sm">
            <code className="font-mono text-slate-light">
              {focusCode.split('\n').map((line, i) => {
                // simple token coloring via spans
                const highlighted = line
                  .replace(/(:focus-visible|:focus|\.oracle-btn)/g, '<mark class="selector">$1</mark>')
                  .replace(/(outline|border-radius|box-shadow|order|transition)(?=:)/g, '<mark class="prop">$1</mark>')
                  .replace(/(#[0-9a-fA-F]{3,6}|rgba?\([^)]+\))/g, '<mark class="value">$1</mark>');
                return (
                  <span key={i} className="block">
                    <span className="mr-4 select-none font-mono text-[10px] text-slate/40">
                      {String(i + 1).padStart(2, ' ')}
                    </span>
                    {line.startsWith('/*') ? (
                      <span className="text-slate/60">{line}</span>
                    ) : line.includes(':') && !line.startsWith('[') ? (
                      (() => {
                        const colonIdx = line.indexOf(':');
                        const prop = line.slice(0, colonIdx);
                        const val = line.slice(colonIdx);
                        const isSelector = line.trim().endsWith('{') || line.trim() === '}' || line.trim() === '';
                        if (isSelector) return <span className="text-amber-300/80">{line}</span>;
                        return (
                          <>
                            <span className="text-slate-light/80">{prop}</span>
                            <span className="text-green/80">{val}</span>
                          </>
                        );
                      })()
                    ) : line.trim().endsWith('{') || line.trim() === '}' ? (
                      <span className="text-amber-300/80">{line}</span>
                    ) : line.startsWith('[') ? (
                      <span className="text-slate-light/70">{line}</span>
                    ) : (
                      <span>{line}</span>
                    )}
                  </span>
                );
              })}
            </code>
          </pre>
        </div>

        {/* Implementation result image */}
        <figure className="mt-8">
          <div className="overflow-hidden rounded-xl border border-navy-lighter/60 shadow-card">
            <img
              src="/images/tipps/tipps-after.png"
              alt="Redesigned TIPPS SSO Login Interface"
              className="w-full object-cover"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 text-center font-mono text-xs text-slate">
            Redesigned WCAG-compliant SSO Authentication Gate implemented on Oracle B2C Service
          </figcaption>
        </figure>
      </section>

      {/* ── Section 3: Flexbox & Validation ── */}
      <section className="border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">03 — Responsiveness</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Flexbox Responsiveness & Live User Validation
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Lightweight layout architecture paired with a live deployment testbed enabled rapid,
          evidence-based iteration before production lock-in.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {flexboxPoints.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-navy-lighter/50 bg-navy-light/40 p-5 transition-colors hover:border-green/25"
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-green/10">
                {item.title === 'Flexbox Layouts' ? (
                  <svg className="h-4 w-4 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                )}
              </div>
              <h3 className="font-semibold text-slate-lightest">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 4: Revision Control & Deployment ── */}
      <section className="border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">04 — Deployment</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Platform-Native Revision Control & Zero-Downtime Deployment
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Leveraged Oracle B2C Service's built-in administration and staging suite to deliver a
          structured, auditable deployment pipeline — without relying on external version control tooling.
        </p>

        <div className="mt-8 space-y-4">
          {riskPoints.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border border-navy-lighter/50 bg-navy-light/30 p-5 transition-colors hover:border-green/20"
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green/10">
                <RiskIcon type={item.icon} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-lightest">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Impact Badges ── */}
      <section className="py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">05 — Impact</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Key Impact
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
          Measurable engineering outcomes delivered within an Oracle B2C legacy environment.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {impacts.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-green/25 bg-green/[0.05] px-4 py-3 shadow-[0_0_12px_rgba(100,255,218,0.06)]"
            >
              <ImpactIcon type={item.icon} />
              <span className="text-sm font-medium text-slate-lightest">{item.label}</span>
            </li>
          ))}
        </ul>

        <ProjectPager projectId="tipps-dev" />
      </section>
    </article>
  );
}
