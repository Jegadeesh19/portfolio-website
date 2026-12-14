import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Terminal, Trophy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const TYPE_META = {
  Education: {
    icon: GraduationCap,
    badge: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
  },
  Experience: {
    icon: Briefcase,
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  },
  Training: {
    icon: Terminal,
    badge: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
  },
  Achievement: {
    icon: Trophy,
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
};

export default function ExperienceSection({ timeline = [] }) {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Journey"
          title="Experience & Education"
          subtitle="Academic milestones, internships, technical training, and hackathon achievements."
        />

        <div className="relative space-y-6 before:absolute before:left-5 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-purple-500/60 before:via-cyan-400/40 before:to-transparent">
          {timeline.map((item, idx) => {
            const meta = TYPE_META[item.type] || TYPE_META.Experience;
            const Icon = meta.icon;

            return (
              <motion.div
                key={item._id || item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative pl-14 sm:pl-16"
              >
                <div className="absolute left-0 top-5 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#0b1228] border border-cyan-400/35 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>

                <div className="glass-card glass-card-hover rounded-3xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`px-3 py-0.5 rounded-full text-xs font-mono border ${meta.badge}`}>
                      {item.type}
                    </span>
                    <div className="flex items-center gap-2">
                      {item.scoreOrGrade && (
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-white/5 text-slate-200 border border-white/10">
                          {item.scoreOrGrade}
                        </span>
                      )}
                      {item.period && (
                        <span className="text-xs font-mono text-slate-400">{item.period}</span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-cyan-300 font-medium mt-0.5">
                    {item.organization}
                    {item.location ? ` • ${item.location}` : ''}
                  </p>

                  {item.description && (
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                      {item.highlights.map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
