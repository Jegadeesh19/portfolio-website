import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, FolderGit2, Github } from 'lucide-react';
import ProjectModal from '../components/ProjectModal';
import SectionHeading from '../components/SectionHeading';
import { resolveAssetUrl } from '../services/api';

export default function ProjectsSection({ projects = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category || 'Other'));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (categoryFilter === 'All') return projects;
    return projects.filter((p) => (p.category || 'Other') === categoryFilter);
  }, [projects, categoryFilter]);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Work"
          title="Projects & Architectures"
          subtitle="Real-world full-stack applications, P2P encrypted systems, and enterprise network topologies."
        />

        {categories.length > 2 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  categoryFilter === cat
                    ? 'btn-gradient'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => (
            <motion.article
              key={project._id || project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-slate-950 border-b border-white/10 overflow-hidden group">
                {project.image ? (
                  <img
                    src={resolveAssetUrl(project.image)}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/30 to-cyan-900/30">
                    <FolderGit2 className="w-12 h-12 text-cyan-400/60" />
                  </div>
                )}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-mono bg-[#030712]/80 backdrop-blur-md text-cyan-300 border border-cyan-400/30">
                  {project.category || 'Project'}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-white leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.technologies || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-gradient"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/30 transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
