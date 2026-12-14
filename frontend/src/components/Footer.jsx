import { Github, Linkedin, Mail, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer({ profile }) {
  const name = profile?.name || 'Jegadeesh M';
  const contact = profile?.contact || {};
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#020510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold text-white">
              {name}
              <span className="text-cyan-400">.</span>
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Computer Science Engineering Student &bull; Full Stack Developer &bull; Networking Enthusiast
            </p>
          </div>

          <div className="flex items-center gap-3">
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            <Link
              to="/admin/login"
              aria-label="Admin Portal"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {year} {name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, Express &amp; MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
