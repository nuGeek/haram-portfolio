import { Link } from 'react-router-dom';
import CaseStudyImage from '../components/CaseStudyImage';
import { CaseStudyGalleryProvider } from '../components/CaseStudyGallery';
import ProjectPager from '../components/ProjectPager';

const meta = [
  {
    label: 'Role',
    value: 'Freelance UX/UI Designer & Web Developer (ABN Sole Trader)',
  },
  {
    label: 'Client',
    value: 'OUHH DATS NICE (ouhhdatsnice.com)',
  },
  {
    label: 'Core Focus',
    value: 'E-Commerce UX, Brand Storytelling, Custom Front-End & Shopify Styling',
  },
];

const contextPoints = [
  {
    title: 'Brand Personality vs. Generic Storefront',
    body: 'A Melbourne-based finger lime bitters beverage brand needed a storefront that felt energetic and approachable — not like a template catalog that hid the brand story.',
  },
  {
    title: 'Discovery-to-Checkout Friction',
    body: 'Customers needed clearer cues around product appeal, social proof, and delivery expectations so the path from browsing to purchase stayed transparent.',
  },
  {
    title: 'Cross-Viewport Consistency',
    body: 'Custom layout sections, visual assets, and interactive elements had to stay cohesive across desktop and mobile shopping sessions.',
  },
];

const solutions = [
  {
    title: 'Brand-Led Visual Direction',
    body: 'Shaped the storefront around the brand\'s energetic, approachable voice — combining bold calls to action like "GRAB YOUR FIZZ!", brand origin storytelling, and social proof ("What They\'re Saying").',
  },
  {
    title: 'Clear Delivery & Purchase Cues',
    body: 'Highlighted key purchasing and delivery information — such as local delivery zones around Clayton South and cart actions — to keep the buying journey transparent.',
  },
  {
    title: 'Custom Front-End & Theme Refinement',
    body: 'Tailored layout sections, visual assets, and interactive storefront elements to keep the experience consistent across desktop and mobile viewports.',
  },
];

const deliverables = [
  {
    title: 'Personality-First Storefront',
    body: 'Reframed the shopping experience around brand origin storytelling and playful CTAs that match the product\'s energetic voice.',
  },
  {
    title: 'Transparent Purchase Journey',
    body: 'Surfaced delivery zones, cart actions, and key buying cues so customers know what happens before checkout.',
  },
  {
    title: 'Social Proof Integration',
    body: 'Elevated customer reviews ("What They\'re Saying") as a trust layer alongside product and brand narrative.',
  },
  {
    title: 'Shopify Theme & Front-End Polish',
    body: 'Customised layout sections and interactive elements for a cohesive desktop and mobile storefront experience.',
  },
];

const reflections = [
  {
    title: 'Matching Tone to Product',
    body: 'Unlike an informational community site, a beverage e-commerce experience thrives on personality, immediate product appeal, and clear next steps from discovery to checkout.',
    icon: 'heart',
  },
  {
    title: 'Story + Commerce Together',
    body: 'Origin storytelling and social proof work best when they sit next to, not instead of, practical purchase and delivery information.',
    icon: 'code',
  },
  {
    title: 'Freelance Delivery Under Brand Constraints',
    body: 'Working directly with a founder as an ABN sole trader meant balancing creative direction with Shopify platform constraints and real customer shopping needs.',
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

export default function OuhhCaseStudy() {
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
            Refreshing an E-Commerce Storefront Around Brand Story & Customer Journey
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
            Redesigning and customising the OUHH DATS NICE storefront to better reflect the brand&apos;s
            personality and support smooth online shopping.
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
            Working with the founder of OUHH DATS NICE, a Melbourne-based finger lime bitters
            beverage brand, I helped redesign and customise the storefront to better reflect the
            brand&apos;s personality and support smooth online shopping. The site pairs playful origin
            storytelling and customer reviews with clear product and delivery touchpoints.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
            <CaseStudyImage
              src="/images/project-portfolio.svg"
              caption="OUHH DATS NICE storefront — brand-led e-commerce experience"
            />
            <ul className="space-y-6">
              <li>
                <h3 className="text-lg font-semibold text-slate-lightest">
                  The Brand & Commerce Challenges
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
            The redesign balanced brand storytelling with practical e-commerce cues — so personality
            and purchase clarity reinforce each other.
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
            From brand-led visual direction through Shopify theme refinement — outcomes that make
            discovery, trust, and checkout clearer.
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
            Lessons from shaping an e-commerce experience where brand tone and shopping clarity both
            have to win.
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

          <ProjectPager projectId="ouhh-ux" />
        </section>
      </article>
    </CaseStudyGalleryProvider>
  );
}
