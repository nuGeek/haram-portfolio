import { useState } from 'react';
import { profile } from '../utils/data';

const initial = { name: '', email: '', message: '' };
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || profile.email;

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    setLoading(true);
    setStatus(null);
    // Form posts to hidden iframe — no page redirect, no CORS issues
    window.setTimeout(() => {
      setLoading(false);
      setStatus({
        type: 'success',
        message: 'Message sent — I’ll get back to you soon.',
      });
      setForm(initial);
    }, 1200);
  };

  return (
    <>
      <iframe
        name="formsubmit_frame"
        title="Form submission"
        className="hidden"
        tabIndex={-1}
        aria-hidden
      />

      <form
        action={`https://formsubmit.co/${encodeURIComponent(contactEmail)}`}
        method="POST"
        target="formsubmit_frame"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_subject" value={`Portfolio message from ${form.name || 'visitor'}`} />
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
        <input type="hidden" name="_replyto" value={form.email} />

        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-light">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full min-h-[44px] rounded-lg border border-navy-lighter bg-navy-light/50 px-4 py-3 text-slate-lightest placeholder:text-slate/60 focus:border-green focus:outline-none focus:ring-1 focus:ring-green"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-light">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full min-h-[44px] rounded-lg border border-navy-lighter bg-navy-light/50 px-4 py-3 text-slate-lightest placeholder:text-slate/60 focus:border-green focus:outline-none focus:ring-1 focus:ring-green"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-light">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className="w-full resize-y rounded-lg border border-navy-lighter bg-navy-light/50 px-4 py-3 text-slate-lightest placeholder:text-slate/60 focus:border-green focus:outline-none focus:ring-1 focus:ring-green"
            placeholder="Tell me about your project..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full sm:w-auto disabled:opacity-60"
        >
          {loading ? 'Sending...' : 'Send message'}
        </button>
        {status && (
          <p
            role="alert"
            className={`text-sm ${status.type === 'success' ? 'text-green' : 'text-red-400'}`}
          >
            {status.message}
          </p>
        )}
      </form>
    </>
  );
}
