import Hero from '../components/Hero';
import AboutText from '../components/AboutText';
import Card from '../components/Card';
import ToolGrid from '../components/ToolGrid';

export default function About() {
  return (
    <div className="py-12 sm:py-16">
      <Hero compact />
      <section className="mt-12">
        <h1 className="section-heading">About</h1>
        <AboutText />
      </section>

      <section className="mt-16">
        <h2 className="section-heading">How it&apos;s built</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h3 className="mb-2 font-semibold text-slate-lightest">UX discovery</h3>
            <p className="text-sm leading-relaxed text-slate">
              End-to-end research, storyboards, journey maps, and Figma prototypes that
              translate user insights into shippable interface patterns.
            </p>
          </Card>
          <Card>
            <h3 className="mb-2 font-semibold text-slate-lightest">Design systems</h3>
            <p className="text-sm leading-relaxed text-slate">
              Scalable UI libraries and WCAG 2.1 AA–aligned components — from Figma specs
              through live HTML/CSS/JS validation sites.
            </p>
          </Card>
          <Card className="sm:col-span-2">
            <h3 className="mb-2 font-semibold text-slate-lightest">Design-to-code</h3>
            <p className="text-sm leading-relaxed text-slate">
              React, Java, and front-end prototyping with a developer&apos;s lens — helping
              cross-functional teams align on feasibility and ship faster.
            </p>
          </Card>
        </div>
      </section>

      <section className="mt-16">
        <ToolGrid />
      </section>
    </div>
  );
}
