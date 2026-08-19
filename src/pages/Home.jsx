import AboutText from '../components/AboutText';
import ExperienceList from '../components/ExperienceList';
import TrackSelection from '../components/TrackSelection';
import ToolGrid from '../components/ToolGrid';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import Card from '../components/Card';

export default function Home() {
  return (
    <div className="pb-8 lg:pb-0">
      <section className="mb-16 scroll-mt-24 lg:mb-32 lg:hidden">
        <Hero compact />
      </section>

      <section id="about" className="mb-16 scroll-mt-24 lg:mb-32">
        <h2 className="section-heading lg:sr-only">About</h2>
        <AboutText />
      </section>

      <section id="experience" className="mb-16 scroll-mt-24 lg:mb-32">
        <h2 className="section-heading">Experience</h2>
        <ExperienceList />
      </section>

      <section id="work" className="mb-16 scroll-mt-24 lg:mb-32">
        <h2 className="section-heading">Portfolio tracks</h2>
        <p className="mb-8 text-sm leading-relaxed text-slate sm:text-base">
          Two focus areas I bring to product teams — UX/UI case studies and web development work.
        </p>
        <TrackSelection />
      </section>

      <section className="mb-16 lg:mb-32">
        <ToolGrid />
      </section>

      <section id="contact" className="mb-16 scroll-mt-24 lg:mb-32">
        <h2 className="section-heading">Contact</h2>
        <p className="mb-8 text-sm leading-relaxed text-slate sm:text-base">
          Have a role or project in mind? Send a message — I typically reply within a few business
          days.
        </p>
        <Card>
          <ContactForm />
        </Card>
      </section>

      <Footer />
    </div>
  );
}
