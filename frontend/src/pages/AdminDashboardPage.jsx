import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  UserCircle,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CertificationsManager from '../components/admin/CertificationsManager';
import MessagesManager from '../components/admin/MessagesManager';
import ProfileResumeManager from '../components/admin/ProfileResumeManager';
import ProjectsManager from '../components/admin/ProjectsManager';
import SkillsManager from '../components/admin/SkillsManager';
import TimelineManager from '../components/admin/TimelineManager';
import LoadingScreen from '../components/LoadingScreen';
import { useAuth } from '../hooks/useAuth';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import api from '../services/api';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Technical Skills', icon: Cpu },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'timeline', label: 'Experience & Edu', icon: Briefcase },
  { id: 'profile', label: 'Profile & Resume', icon: UserCircle },
  { id: 'messages', label: 'Messages', icon: Mail },
];

export default function AdminDashboardPage() {
  useDocumentTitle('Admin Dashboard | Portfolio CMS', 'Manage portfolio projects, skills, certifications, resume, and messages.');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [overview, setOverview] = useState(null);
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [messages, setMessages] = useState([]);

  const notify = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4000);
  }, []);

  const loadAll = useCallback(async () => {
    try {
      const [
        overviewRes,
        profileRes,
        projectsRes,
        skillsRes,
        certsRes,
        timelineRes,
        messagesRes,
      ] = await Promise.all([
        api.get('/dashboard/overview'),
        api.get('/profile'),
        api.get('/projects'),
        api.get('/skills'),
        api.get('/certifications'),
        api.get('/timeline'),
        api.get('/contact'),
      ]);

      setOverview(overviewRes.data.data);
      setProfile(profileRes.data.data);
      setProjects(projectsRes.data.data || []);
      setSkills(skillsRes.data.data || []);
      setCertifications(certsRes.data.data || []);
      setTimeline(timelineRes.data.data || []);
      setMessages(messagesRes.data.data || []);
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  if (loading) {
    return <LoadingScreen message="Loading Admin Dashboard..." />;
  }

  const stats = overview?.stats || {
    totalProjects: projects.length,
    totalSkills: skills.length,
    totalCertifications: certifications.length,
    totalTimelineItems: timeline.length,
    totalMessages: messages.length,
    unreadMessages: messages.filter((m) => m.status === 'unread').length,
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-white/10 bg-[#050a18]/90 backdrop-blur-xl p-5 justify-between">
        <div>
          <div className="px-2 pb-6 border-b border-white/10">
            <p className="text-lg font-extrabold text-white">
              Portfolio<span className="text-cyan-400">.</span>CMS
            </p>
            <p className="text-xs font-mono text-slate-400 mt-1 truncate">{user?.email}</p>
          </div>

          <nav className="mt-6 space-y-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'btn-gradient'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                  {tab.id === 'messages' && stats.unreadMessages > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-cyan-400/20 text-cyan-200">
                      {stats.unreadMessages}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Portfolio
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-400/25"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b border-white/10 bg-[#030712]/85 backdrop-blur-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-white">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-200"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-400/25 text-rose-200"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 lg:hidden"
            >
              <motion.div
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                onClick={(e) => e.stopPropagation()}
                className="w-64 h-full bg-[#050a18] border-r border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <span className="font-bold text-white">Portfolio.CMS</span>
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      className="p-1.5 rounded-lg bg-white/5 text-slate-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <nav className="mt-4 space-y-1">
                    {TABS.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setActiveTab(tab.id);
                            setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm ${
                            activeTab === tab.id ? 'btn-gradient' : 'text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className={`mx-4 sm:mx-8 mt-4 px-4 py-3 rounded-2xl text-sm flex items-center gap-2.5 border ${
                toast.type === 'success'
                  ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-400/30 text-rose-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Body */}
        <main className="p-4 sm:p-8 flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: 'Total Projects', value: stats.totalProjects, icon: FolderGit2, tab: 'projects' },
                  { label: 'Technical Skills', value: stats.totalSkills, icon: Cpu, tab: 'skills' },
                  { label: 'Certifications', value: stats.totalCertifications, icon: Award, tab: 'certifications' },
                  {
                    label: 'Contact Messages',
                    value: `${stats.totalMessages} (${stats.unreadMessages} unread)`,
                    icon: Mail,
                    tab: 'messages',
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => setActiveTab(card.tab)}
                      className="text-left glass-card glass-card-hover rounded-3xl p-6"
                    >
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-cyan-300" />
                      </div>
                      <p className="text-xs font-mono text-slate-400">{card.label}</p>
                      <p className="text-2xl font-extrabold text-white mt-1">{card.value}</p>
                    </button>
                  );
                })}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="glass-card rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-white">Recent Contact Submissions</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('messages')}
                      className="text-xs text-cyan-300 hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  {messages.length === 0 ? (
                    <p className="text-sm text-slate-400">No contact submissions yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {messages.slice(0, 4).map((m) => (
                        <div
                          key={m._id}
                          className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-white">{m.name}</span>
                            <span className="font-mono text-cyan-300">{m.status}</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1">{m.subject}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="glass-card rounded-3xl p-6 space-y-4">
                  <h2 className="font-bold text-white">Quick Management</h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Welcome back, <span className="text-white font-semibold">{user?.name}</span>. Every edit made here updates the MongoDB database and reflects immediately on your public portfolio.
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white text-left"
                    >
                      + Manage Projects
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('skills')}
                      className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white text-left"
                    >
                      + Update Skills
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white text-left"
                    >
                      + Edit About &amp; Resume
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('timeline')}
                      className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white text-left"
                    >
                      + Experience &amp; Edu
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <ProjectsManager projects={projects} onRefresh={loadAll} notify={notify} />
          )}

          {activeTab === 'skills' && (
            <SkillsManager skills={skills} onRefresh={loadAll} notify={notify} />
          )}

          {activeTab === 'certifications' && (
            <CertificationsManager
              certifications={certifications}
              onRefresh={loadAll}
              notify={notify}
            />
          )}

          {activeTab === 'timeline' && (
            <TimelineManager timeline={timeline} onRefresh={loadAll} notify={notify} />
          )}

          {activeTab === 'profile' && (
            <ProfileResumeManager profile={profile} onRefresh={loadAll} notify={notify} />
          )}

          {activeTab === 'messages' && (
            <MessagesManager messages={messages} onRefresh={loadAll} notify={notify} />
          )}
        </main>
      </div>
    </div>
  );
}
