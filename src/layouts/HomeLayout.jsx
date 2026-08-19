import { Link, Outlet, useNavigate } from 'react-router-dom';
import { profile, navLinks } from '../utils/data';
import { useActiveSection } from '../utils/hooks';
import SideNav from '../components/SideNav';
import SocialLinks from '../components/SocialLinks';
import Header from '../components/Header';
import Spotlight from '../components/Spotlight';

const sectionIds = navLinks.map((l) => l.hash);

export default function HomeLayout() {
  const activeId = useActiveSection(sectionIds);
  const navigate = useNavigate();

  const scrollToSection = (hash) => {
    navigate(`/#${hash}`, { replace: true });
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div className="relative min-h-screen">
      <Spotlight />
      <Header onNavigate={scrollToSection} />

      <div className="relative z-10 mx-auto w-full max-w-layout px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="lg:mx-auto lg:flex lg:max-w-[1100px] lg:justify-between lg:gap-16 xl:gap-20">
          <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[min(40%,22rem)] lg:shrink-0 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <Link to="/" className="block">
                <h1 className="text-4xl font-bold tracking-tight text-slate-lightest xl:text-5xl">
                  {profile.name}
                </h1>
                <h2 className="mt-3 text-lg font-medium leading-snug text-slate-lightest">
                  {profile.title}
                </h2>
                <p className="mt-5 max-w-[18rem] text-sm font-medium leading-relaxed text-slate-light">
                  {profile.tagline}
                </p>
              </Link>

              <SideNav activeId={activeId} onNavigate={scrollToSection} />
            </div>
            <SocialLinks className="pb-10" />
          </aside>

          <main className="min-w-0 lg:w-[min(55%,36rem)] lg:shrink-0 lg:py-24">
            <Outlet context={{ activeId, scrollToSection }} />
          </main>
        </div>
      </div>
    </div>
  );
}
