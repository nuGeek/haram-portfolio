import { Link } from 'react-router-dom';
import CaseStudyImage from '../components/CaseStudyImage';
import { CaseStudyGalleryProvider } from '../components/CaseStudyGallery';
import ProjectPager from '../components/ProjectPager';

const meta = [
  {
    label: 'Role',
    value: 'Lead UX/UI & Web Developer',
  },
  {
    label: 'Tools',
    value: 'Figma, HTML/CSS/JS, React, Tailwind',
  },
  {
    label: 'Impact',
    value: 'WCAG 2.1 AA Compliance, SSO Simplification',
  },
];

const bottlenecks = [
  {
    title: 'Severe Cognitive Overload',
    body: "The gateway interface was cluttered with irrelevant global navigation ('Home', 'Browsing') and an active Search bar, which diluted the primary security purpose of the page.",
  },
  {
    title: 'Confusing Login Selection',
    body: 'Users were forced to decipher complex, non-standardised agency emblems to select their login source (TMR/QPS vs. QGAP/QGSC), leading to a high rate of navigation errors.',
  },
  {
    title: 'WCAG Non-Compliance',
    body: 'Text colours, small font weights, and layout structure failed WCAG guidelines, creating severe barriers for users with low vision or cognitive impairments.',
  },
];

const solutions = [
  {
    title: 'Single-Action SSO Integration',
    body: "Replaced the confusing multi-button agency selection layout with a centralised, high-visibility 'Log in' button, fully integrated with corporate Single Sign-On (SSO).",
  },
  {
    title: 'Eliminating Cognitive Noise',
    body: "Stripped away distracting navigational elements (global Search and Home pathways) that typically break the security gateway experience.",
  },
  {
    title: 'Structured Escalation Paths',
    body: "Designed clear alternative actions: an explicit 'Request access' link for verified TMR emails, and a 'Need help?' section with a direct mail path to the K&IM team.",
  },
];

const iterationPoints = [
  {
    title: 'Systematic Iteration (V1.0–V7.2)',
    body: 'Mapped and tested user-flow edge cases directly on the Figma canvas, focusing on Request Access visibility and helpdesk contact points.',
  },
  {
    title: 'Seamless Mobile Responsiveness',
    body: 'Two-column desktop layouts stack into a single-column mobile viewport, keeping the Log in button and help text touch-targetable.',
  },
  {
    title: 'Edge-Case Documentation',
    body: 'Each iteration frame captured layout, illustration balance, and escalation paths so engineering could ship without guesswork.',
  },
];

const reflections = [
  {
    title: 'Bridging Design & Technical Feasibility',
    body: 'Validating Figma mockups with live HTML/CSS test sites early on eliminated late-stage layout bugs and drastically reduced developer handover friction.',
    icon: 'code',
  },
  {
    title: 'Accessibility as a Foundation, Not an Afterthought',
    body: 'Designing for strict WCAG 2.1 AA compliance taught me that accessible contrast ratios and focus states ultimately improve usability for all users, not just those with impairments.',
    icon: 'heart',
  },
  {
    title: 'What I Would Do Differently',
    body: 'If given more time, I would establish quantitative user tracking (e.g., login success rates, task-completion time) to measure the long-term impact with hard metrics alongside qualitative feedback.',
    icon: 'target',
  },
];

function ReflectionIcon({ type }) {
  if (type === 'code') {
    return (
      <svg className="h-6 w-6 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg className="h-6 w-6 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  );
}

const systemPoints = [
  {
    title: 'Dynamic Auto Layout',
    body: 'Foundational patterns (Search Bar, Navigation Panels) automatically adjust margins, padding, and alignment across viewports.',
  },
  {
    title: 'Systematic Component Sets',
    body: 'Multi-state elements (Solid v1.0 vs. Outlined v2.0) toggle within Figma while maintaining identical spacing and property tokens.',
  },
  {
    title: 'Bridge Between Design & Code',
    body: 'Figma specifications translated into reusable frontend stylesheet rules — treating design tokens as flexible CSS assets.',
  },
];

const deliverables = [
  {
    title: '100% WCAG 2.1 AA Compliance',
    body: 'Contrast, typography, and structure were rebuilt to meet accessibility standards for a high-traffic government knowledge platform.',
  },
  {
    title: 'Responsive-Ready Blueprint',
    body: 'Delivered consistent layouts for desktop and mobile, ensuring standard component behaviours across viewport sizes.',
  },
  {
    title: 'Minimized Handover Friction',
    body: 'Clear Figma state documentation reduced post-deployment layout bugs and enabled a high-fidelity developer handoff.',
  },
  {
    title: 'Production-Ready Implementation',
    body: 'Beyond high-fidelity prototyping, I executed frontend markup integration — translating the compliant gateway into clean, shippable code.',
  },
];

function CheckIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function TippsCaseStudy() {
  return (
    <CaseStudyGalleryProvider>
    <article className="animate-fade-in py-8 sm:py-10">
      <Link
        to="/ux-ui"
        className="inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
      >
        <span aria-hidden>←</span> Back to UX/UI Projects
      </Link>

      {/* Header & metadata */}
      <header className="mt-8 border-b border-navy-lighter/50 pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">Featured UX Case Study</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
          Streamlining Multi-Agency SSO Authentication & Component Bank for TIPPS
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
          An end-to-end UX/UI and accessibility overhaul for Queensland Government’s Transport
          Information Platform.
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {meta.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-navy-lighter/50 bg-navy-light/40 p-4"
            >
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">{item.label}</dt>
              <dd className="mt-2 text-sm font-medium leading-snug text-slate-lightest">{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Section 1 */}
      <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">01 — Context</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          The Context & Legacy Bottlenecks
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Redesigning the authentication interface for the Transport Information, Policy &
          Procedures System (TIPPS) to support multi-agency collaboration while aligning with
          Queensland Government data security compliance.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
          <CaseStudyImage
            src="/images/tipps/tipps-before.png"
            caption="TIPPS login page (Before)"
          />
          <ul className="space-y-6">
            <li>
              <h3 className="text-lg font-semibold text-slate-lightest">
                The Legacy UX & Accessibility Bottlenecks
              </h3>
            </li>
            {bottlenecks.map((item) => (
              <li key={item.title}>
                <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 2 */}
      <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">02 — Solution</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          The Solution: Single-Action Access Gate
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          To eliminate authentication confusion and satisfy government security compliance, I
          completely overhauled the portal landing into a secure, single-action entry point.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
          <CaseStudyImage
            src="/images/tipps/tipps-after.png"
            caption="TIPPS login page (After)"
            className="lg:order-1"
          />
          <ul className="space-y-6 lg:order-2">
            {solutions.map((item) => (
              <li key={item.title}>
                <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 3 */}
      <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">03 — Iteration</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Design Iteration & Responsive Architecture
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          A highly disciplined design iteration process tested layout variations, informational
          blocks, and illustration balance across versions 1.0 through 7.2 — including stacked
          mobile viewports.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
          <CaseStudyImage
            src="/images/tipps/figma-iterations.png"
            caption="Figma canvas mapping edge cases & layouts"
            aspect="aspect-[4/3]"
          />
          <ul className="space-y-6">
            {iterationPoints.map((item) => (
              <li key={item.title}>
                <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 4 */}
      <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">04 — Design System</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Enterprise Component Bank & Design System
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          As the platform scaled across agencies, standalone designs created visual discrepancies.
          I established a centralized Component Bank in Figma as a single source of truth for
          spacing, atomic elements, and multi-state variables.
        </p>

        <ul className="mt-8 space-y-5">
          {systemPoints.map((item) => (
            <li key={item.title} className="flex gap-3">
              <CheckIcon />
              <div>
                <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <CaseStudyImage
            src="/images/tipps/component-bank.png"
            caption="Figma canvas — component bank & design tokens"
            aspect="aspect-[16/10]"
          />
        </div>
      </section>

      {/* Section 5 */}
      <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">05 — Impact</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Key Impact & Deliverables
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          From discovery through production frontend implementation — measurable outcomes for
          accessibility, handover quality, and launch velocity.
        </p>

        <ul className="mt-8 space-y-3">
          {deliverables.map((item) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-xl border border-navy-lighter/50 bg-navy-light/30 p-4"
            >
              <CheckIcon />
              <div>
                <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Reflection */}
      <section className="scroll-mt-24 py-8 sm:py-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">06 — Reflection</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
          Reflection & Key Takeaways
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Lessons from leading a government-scale redesign — spanning design systems, accessibility,
          and front-end delivery.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reflections.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-navy-lighter/50 bg-navy-light/40 p-5 transition-colors hover:border-green/25"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-green-tint">
                <ReflectionIcon type={item.icon} />
              </div>
              <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
            </li>
          ))}
        </ul>

        <ProjectPager projectId="tipps-ux" />
      </section>
    </article>
    </CaseStudyGalleryProvider>
  );
}
