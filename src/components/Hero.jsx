import { profile } from '../utils/data';

export default function Hero({ compact = false }) {
  if (compact) {
    return (
      <div className="animate-fade-in">
        <p className="mb-2 font-mono text-sm text-green">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-lightest sm:text-5xl">
          {profile.name}.
        </h1>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate sm:text-3xl">
          {profile.title}.
        </h2>
        <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-slate-lightest">
          {profile.tagline}
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">{profile.bio}</p>
      </div>
    );
  }

  return (
    <section className="animate-fade-in py-8 lg:py-0">
      <p className="mb-3 font-mono text-sm text-green sm:text-base">Hi, my name is</p>
      <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-slate-lightest">
        {profile.name}.
      </h1>
      <h2 className="mt-1 text-[clamp(1.5rem,5vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-slate">
        {profile.title}.
      </h2>
      <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-lightest sm:text-lg">
        {profile.tagline}
      </p>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
        {profile.bio}
      </p>
    </section>
  );
}
