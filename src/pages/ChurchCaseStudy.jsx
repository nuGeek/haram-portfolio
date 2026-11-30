import { Link } from 'react-router-dom';
import CaseStudyImage from '../components/CaseStudyImage';
import { CaseStudyGalleryProvider } from '../components/CaseStudyGallery';
import ProjectPager from '../components/ProjectPager';

const meta = [
  {
    label: 'Role',
    value: 'UX/UI Designer & Front-End Developer',
  },
  {
    label: 'Project Type',
    value: 'End-to-End Web Design & Build',
  },
  {
    label: 'Core Focus',
    value: 'Information Hierarchy, Scannable Layouts, Mobile-Friendly Structure',
  },
];

const contextPoints = [
  {
    title: 'Fragmented Community Touchpoints',
    body: 'Key church information — service times, prayer schedules, outreach, home fellowships, media, and contact — was spread across channels, making it hard for visitors to find what they needed in one place.',
  },
  {
    title: 'Dense Reading Friction',
    body: 'Without a clear vertical hierarchy, first-time visitors and regular members alike had to hunt through long blocks of text to locate schedules and actions.',
  },
  {
    title: 'Cross-Device Clarity Gaps',
    body: 'Community content needed to remain scannable and actionable on both desktop and mobile — especially for members checking times or locations on the go.',
  },
];

const solutions = [
  {
    title: 'Clear Section Hierarchy',
    body: 'Grouped essential church information into distinct bands — Service & Prayer Times, Local Outreach, Home Fellowships, Online Worship & Media, and Location & Contact — with a calm navy and warm neutral palette so visitors can scan key details quickly.',
  },
  {
    title: 'Accessible Everyday Actions',
    body: 'Placed primary call-to-action buttons near the top and structured tabular/card blocks for schedules and fellowship groups to reduce reading friction.',
  },
  {
    title: 'Responsive Front-End Build',
    body: 'Implemented the layout with responsive structure so sections stack cleanly and remain easy to read across screen sizes.',
  },
];

const deliverables = [
  {
    title: 'Unified Community Information Hub',
    body: 'Brought schedules, outreach, fellowships, media, and contact into one accessible place with predictable section bands.',
  },
  {
    title: 'Scannable Schedule & Fellowship Blocks',
    body: 'Used tabular and card layouts so members can find service times and home fellowship details without dense reading.',
  },
  {
    title: 'Primary CTAs Up Front',
    body: 'Surfaced everyday actions near the top of the page so first-time visitors know where to go next.',
  },
  {
    title: 'Mobile-Friendly Vertical Flow',
    body: 'Delivered a responsive structure that stacks cleanly on smaller screens while preserving hierarchy and readability.',
  },
];

const reflections = [
  {
    title: 'Clarity Over Clutter',
    body: 'Presenting community schedules, media links, and contact details in a predictable vertical flow helps both regular members and first-time visitors find what they need without feeling overwhelmed.',
    icon: 'heart',
  },
  {
    title: 'Hierarchy as Navigation',
    body: 'When information architecture is clear, visitors do not need complex menus — section bands themselves become the wayfinding system.',
    icon: 'code',
  },
  {
    title: 'Design for Two Audiences',
    body: 'A church site must serve returning members checking familiar details and newcomers learning the community for the first time — the same layout should work for both.',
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

function CheckIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function ChurchCaseStudy() {
  return (
    <CaseStudyGalleryProvider>
      <article className="animate-fade-in py-8 sm:py-10">
        <Link
          to="/ux-ui"
          className="inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
        >
          <span aria-hidden>←</span> Back to UX/UI Projects
        </Link>

        <header className="mt-8 border-b border-navy-lighter/50 pb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-green">UX Case Study</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            Structuring Clear Information & Community Access for a Church Website
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
            Designing and building a clean, structured website for a local church to present key
            community information in one accessible place.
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

        {/* 01 — Context */}
        <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-green">01 — Context</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
            Executive Summary
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
            I designed and built a clean, structured website for a local church to present key
            community information in one accessible place. The layout organises core
            touchpoints—service and prayer schedules, local outreach, small group (home fellowship)
            details, online media, and location/contact information—into clear, scannable sections
            across desktop and mobile.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
            <CaseStudyImage
              src="/images/project-church.svg"
              caption="Local church website — community information structure"
            />
            <ul className="space-y-6">
              <li>
                <h3 className="text-lg font-semibold text-slate-lightest">
                  The Information Architecture Challenges
                </h3>
              </li>
              {contextPoints.map((item) => (
                <li key={item.title}>
                  <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 — Design & Implementation */}
        <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-green">02 — Design</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
            UX/UI Design & Front-End Implementation
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
            The solution focused on calm visual hierarchy, everyday actions near the top, and a
            responsive front-end build that keeps community details easy to scan on any device.
          </p>

          <ul className="mt-8 space-y-6">
            {solutions.map((item) => (
              <li key={item.title} className="flex gap-3">
                <CheckIcon />
                <div>
                  <h4 className="font-semibold text-slate-lightest">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate sm:text-base">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 — Impact */}
        <section className="scroll-mt-24 border-b border-navy-lighter/40 py-8 sm:py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-green">03 — Impact</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
            Key Impact & Deliverables
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
            From information architecture through responsive front-end delivery — outcomes that make
            community access clearer for members and newcomers alike.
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

        {/* 04 — Reflection */}
        <section className="scroll-mt-24 py-8 sm:py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-green">04 — Reflection</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-lightest sm:text-3xl">
            Reflection & Key Takeaways
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
            Lessons from designing a community-facing informational site around clarity, hierarchy,
            and dual audiences.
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

          <ProjectPager projectId="church-ux" />
        </section>
      </article>
    </CaseStudyGalleryProvider>
  );
}
