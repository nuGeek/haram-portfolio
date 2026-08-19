import { Link } from 'react-router-dom';
import ProjectPager from '../components/ProjectPager';
import { getAdjacentProjects } from '../utils/data';

export default function EmotionDiary() {
  const { current } = getAdjacentProjects('emotion-diary');

  return (
    <article className="animate-fade-in py-10 sm:py-14">
      <Link
        to="/ux-ui"
        className="inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
      >
        <span aria-hidden>←</span> Back to UX/UI Projects
      </Link>

      <header className="mt-8 border-b border-navy-lighter/50 pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-green">UX/UI Case Study</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl">
          {current?.title ?? 'Emotion Diary App'}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
          {current?.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {current?.tech.map((t) => (
            <li key={t} className="rounded-md bg-green-tint px-2 py-1 font-mono text-xs text-green">
              {t}
            </li>
          ))}
        </ul>
      </header>

      <section className="py-12">
        <p className="text-sm leading-relaxed text-slate sm:text-base">
          A user-centered web app focused on visualizing emotional data. User research and
          usability testing aligned interactions with mental models — more process detail coming
          soon.
        </p>
      </section>

      <ProjectPager projectId="emotion-diary" />
    </article>
  );
}
