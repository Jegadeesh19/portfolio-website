import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Network,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import TypingEffect from '../components/TypingEffect';
import { resolveAssetUrl } from '../services/api';

export default function HeroSection({ profile }) {
  const name = profile?.name || 'Jegadeesh M';
  const role =
    profile?.role ||
    'Computer Science Engineering Student | Full Stack Developer | Networking Enthusiast';
  const headline =
    profile?.headline ||
    'Building Digital Experiences and Connecting the Future Through Technology.';
  const shortIntro =
    profile?.shortIntro ||
    'Aspiring engineer and programmer with strong problem-solving skills in Data Structures and Algorithms, enterprise network design, and modern full-stack web development.';
  const typingRoles = profile?.typingRoles?.length
    ? profile.typingRoles
    : ['Full Stack Developer', 'Networking Enthusiast', 'Computer Science Engineering Student'];
  const contact = profile?.contact || {};
  const resumeDownloadUrl = resolveAssetUrl('/api/profile/resume/download');
  const profileImgUrl = profile?.profileImage ? resolveAssetUrl(profile.profileImage) : '';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Glow Orbs */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-purple-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-cyan-400/25 text-xs sm:text-sm text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-cyan-300">Available for Internships &amp; Projects</span>
            </div>

            <div>
              <p className="text-sm sm:text-base font-mono text-purple-300 mb-2">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {name}
              </h1>
              <p className="mt-3 text-sm sm:text-base font-medium text-slate-300">
                {role}
              </p>
            </div>

            <div className="text-base sm:text-lg text-slate-300 font-medium">
              <span className="text-slate-400 mr-2">&gt;_</span>
              <TypingEffect roles={typingRoles} />
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug gradient-text">
              &ldquo;{headline}&rdquo;
            </h2>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {shortIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={resumeDownloadUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm btn-gradient"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-cyan-400/40 transition-all"
              >
                View Projects
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-purple-500/15 hover:bg-purple-500/25 text-purple-200 border border-purple-400/30 transition-all"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  GitHub
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Profile Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-purple-600 via-blue-500 to-cyan-400 opacity-40 blur-xl" />
              <div className="relative glass-panel rounded-[2rem] p-6 border border-white/15">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b132b] via-[#111c3d] to-[#081024] border border-white/10 flex items-center justify-center">
                  {profileImgUrl ? (
                    <img
                      src={profileImgUrl}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-br from-purple-600/30 via-blue-600/30 to-cyan-500/30 border border-cyan-400/40 flex items-center justify-center shadow-inner mb-4">
                        <span className="text-4xl font-extrabold gradient-text tracking-wider">
                          JM
                        </span>
                      </div>
                      <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                        Profile Photo Placeholder
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Update anytime via Admin Dashboard
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                    <Terminal className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                    <p className="text-[11px] font-mono text-slate-300">Full Stack</p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                    <Network className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                    <p className="text-[11px] font-mono text-slate-300">Networking</p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                    <ShieldCheck className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                    <p className="text-[11px] font-mono text-slate-300">Security</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
