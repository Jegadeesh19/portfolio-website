import { motion } from 'framer-motion';
import { Code2, GraduationCap, MapPin, Network, Shield } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function AboutSection({ profile, timeline = [] }) {
  const aboutMe =
    profile?.aboutMe ||
    'I am a Computer Science Engineering student passionate about Full Stack Development, Networking, and Cybersecurity. I enjoy developing real-world applications, designing scalable network architectures, and solving technical challenges. I continuously explore emerging technologies and improve my technical and problem-solving skills.';

  const educationItems = timeline.filter((item) => item.type === 'Education');
  const location = profile?.contact?.location || 'Chennai, Tamil Nadu, India';

  const pillars = [
    {
      icon: Code2,
      title: 'Full Stack Development',
      desc: 'Building responsive React interfaces paired with structured FastAPI & Node.js REST APIs and SQL/NoSQL databases.',
      color: 'text-purple-400',
    },
    {
      icon: Network,
      title: 'Enterprise Networking',
      desc: 'Designing scalable multi-layer topologies with VLAN segmentation, OSPF routing, DHCP, DNS, and Cisco CLI.',
      color: 'text-cyan-400',
    },
    {
      icon: Shield,
      title: 'Cybersecurity Mindset',
      desc: 'Applying firewall filtering, IDS/IPS concepts, access control lists, and encrypted communication protocols.',
      color: 'text-blue-400',
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          title="Engineering Software & Resilient Networks"
          subtitle="Bridging application architecture with core computer networking and security."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Bio & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </div>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed whitespace-pre-line">
                {aboutMe}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-card glass-card-hover rounded-2xl p-5"
                  >
                    <Icon className={`w-6 h-6 ${pillar.color} mb-3`} />
                    <h3 className="font-bold text-white text-sm">{pillar.title}</h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Education</h3>
                <p className="text-xs text-slate-400">Academic Background</p>
              </div>
            </div>

            <div className="space-y-5">
              {educationItems.length > 0 ? (
                educationItems.map((edu) => (
                  <div
                    key={edu._id}
                    className="relative pl-4 border-l-2 border-cyan-500/30 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-cyan-300">{edu.period}</span>
                      {edu.scoreOrGrade && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-200 border border-purple-400/25">
                          {edu.scoreOrGrade}
                        </span>
                      )}
                    </div>
                    <h4 className="font-semibold text-white text-sm">{edu.title}</h4>
                    <p className="text-xs text-slate-300">{edu.organization}</p>
                    {edu.location && (
                      <p className="text-xs text-slate-500">{edu.location}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  Education details can be added or updated from the Admin Dashboard.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
