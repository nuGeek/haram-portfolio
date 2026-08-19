import ContactForm from '../components/ContactForm';
import Card from '../components/Card';
import SocialLinks from '../components/SocialLinks';

export default function Contact() {
  return (
    <div className="py-12 sm:py-16">
      <header className="mb-10 max-w-xl">
        <p className="font-mono text-sm text-green">Contact</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl">
          Get in touch
        </h1>
        <p className="mt-4 leading-relaxed text-slate">
          Have a question or want to work together? Fill out the form below and your message will
          be sent directly to my inbox.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <ContactForm />
        </Card>
        <aside className="lg:col-span-2">
          <Card>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate">
              Social
            </h2>
            <SocialLinks />
          </Card>
        </aside>
      </div>
    </div>
  );
}
