import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Cpu,
  Globe,
  Lock,
  Network,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CATEGORY_META = {
  Programming: { icon: Code, accent: 'from-purple-500 to-indigo-500', text: 'text-purple-300' },
  Frontend: { icon: Globe, accent: 'from-blue-500 to-cyan-400', text: 'text-blue-300' },
  Backend: { icon: Server, accent: 'from-cyan-500 to-teal-400', text: 'text-cyan-300' },
  Networking: { icon: Network, accent: 'from-indigo-500 to-blue-400', text: 'text-indigo-300' },
  Cybersecurity: { icon: Lock, accent: 'from-rose-500 to-purple-500', text: 'text-rose-300' },
  Tools: { icon: Wrench, accent: 'from-amber-400 to-cyan-400', text: 'text-amber-300' },
};

const CATEGORIES = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Networking',
  'Cybersecurity',
  'Tools',
];

export default function SkillsSection({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const grouped = useMemo(() => {
    const map = {};
    const targetCategories =
      activeCategory === 'All' ? CATEGORIES.slice(1) : [activeCategory];

    targetCategories.forEach((cat) => {
      const items = skills.filter((s) => s.category === cat);
      if (items.length > 0) map[cat] = items;
    });
    return map;
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="py-24 relative bg-[#040919]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Arsenal"
          title="Skills & Technologies"
          subtitle="Organized across software development, enterprise networking, and security tooling."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'btn-gradient'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(grouped).map(([category, items], idx) => {
            const meta = CATEGORY_META[category] || {
              icon: Cpu,
              accent: 'from-blue-500 to-cyan-400',
              text: 'text-cyan-300',
            };
            const Icon = meta.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${meta.text}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{category}</h3>
                    <p className="text-xs font-mono text-slate-400">
                      {items.length} {items.length === 1 ? 'skill' : 'skills'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {items.map((skill) => {
                    const hasScore =
                      skill.proficiency !== null &&
                      skill.proficiency !== undefined &&
                      !Number.isNaN(Number(skill.proficiency));

                    return (
                      <div
                        key={skill._id || skill.name}
                        className="rounded-2xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-slate-100">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            {skill.levelLabel && (
                              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-cyan-300 border border-white/10">
                                {skill.levelLabel}
                              </span>
                            )}
                            {hasScore && (
                              <span className="text-xs font-mono text-slate-300">
                                {skill.proficiency}%
                              </span>
                            )}
                          </div>
                        </div>

                        {hasScore && (
                          <div className="mt-2 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.7, ease: 'easeOut' }}
                              className={`h-full rounded-full bg-gradient-to-r ${meta.accent}`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
