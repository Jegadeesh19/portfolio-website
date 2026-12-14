import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import api from '../services/api';

export default function ContactSection({ profile }) {
  const contact = profile?.contact || {};
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (form.name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (form.subject.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter a subject.' });
      return;
    }
    if (form.message.trim().length < 10) {
      setFeedback({ type: 'error', text: 'Message must be at least 10 characters long.' });
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post('/contact', form);
      setFeedback({
        type: 'success',
        text: data.message || 'Your message has been sent successfully!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Unable to send your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#040919]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get In Touch"
          title="Let's Connect"
          subtitle="Have a project, internship opportunity, or networking question? Send a message directly."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Feel free to reach out via email or connect on GitHub and LinkedIn. All contact form submissions are stored securely and reviewed in the admin portal.
              </p>
            </div>

            <div className="space-y-4">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all group"
                >
                  <span className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-cyan-300" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">Email</p>
                    <p className="text-sm font-medium text-white truncate group-hover:text-cyan-300">
                      {contact.email}
                    </p>
                  </div>
                </a>
              )}

              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all group"
                >
                  <span className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
                    <Github className="w-5 h-5 text-purple-300" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">GitHub</p>
                    <p className="text-sm font-medium text-white truncate group-hover:text-purple-300">
                      {contact.github.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </a>
              )}

              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all group"
                >
                  <span className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-blue-300" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                    <p className="text-sm font-medium text-white truncate group-hover:text-blue-300">
                      {contact.linkedin.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </a>
              )}

              {contact.location && (
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-emerald-300" />
                  </span>
                  <div>
                    <p className="text-xs font-mono text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">{contact.location}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            {feedback && (
              <div
                role="alert"
                className={`flex items-start gap-3 p-4 rounded-2xl text-sm border ${
                  feedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300 mb-2">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration or inquiry"
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm btn-gradient disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending Message...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
