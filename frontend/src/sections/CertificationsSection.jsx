import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function CertificationsSection({ certifications = [] }) {
  return (
    <section id="certifications" className="py-24 relative bg-[#040919]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Credentials"
          title="Certifications & Learning"
          subtitle="Verified networking and engineering credentials backed by continuous hands-on study."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => {
            const inProgress = cert.status === 'In Progress';
            return (
              <motion.div
                key={cert._id || cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-cyan-300" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                        inProgress
                          ? 'bg-amber-500/10 text-amber-300 border-amber-400/30'
                          : 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30'
                      }`}
                    >
                      {inProgress ? (
                        <Clock className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-sm font-medium text-purple-300 mt-1">
                    {cert.issuer}
                    {cert.issueDate ? ` • ${cert.issueDate}` : ''}
                  </p>
                  {cert.description && (
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
