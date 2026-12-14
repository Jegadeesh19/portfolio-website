import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import AboutSection from '../sections/AboutSection';
import CertificationsSection from '../sections/CertificationsSection';
import ContactSection from '../sections/ContactSection';
import ExperienceSection from '../sections/ExperienceSection';
import HeroSection from '../sections/HeroSection';
import ProjectsSection from '../sections/ProjectsSection';
import SkillsSection from '../sections/SkillsSection';
import api from '../services/api';

export default function PortfolioPage() {
  const [data, setData] = useState({
    profile: null,
    projects: [],
    skills: [],
    certifications: [],
    timeline: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle(
    data.profile?.name
      ? `${data.profile.name} | Full Stack Developer & Networking Enthusiast`
      : 'Jegadeesh M | Full Stack Developer & Networking Enthusiast',
    data.profile?.shortIntro ||
      'Personal portfolio of Jegadeesh M — Computer Science Engineering Student, Full Stack Developer, and Networking Enthusiast.'
  );

  const fetchPortfolio = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [profileRes, projectsRes, skillsRes, certsRes, timelineRes] =
        await Promise.all([
          api.get('/profile'),
          api.get('/projects'),
          api.get('/skills'),
          api.get('/certifications'),
          api.get('/timeline'),
        ]);

      setData({
        profile: profileRes.data.data,
        projects: projectsRes.data.data || [],
        skills: skillsRes.data.data || [],
        certifications: certsRes.data.data || [],
        timeline: timelineRes.data.data || [],
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to connect to the portfolio backend API.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  if (loading) {
    return <LoadingScreen message="Loading Jegadeesh's portfolio..." />;
  }

  if (error && !data.profile) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-panel rounded-3xl p-8 text-center">
          <h1 className="text-xl font-bold text-white">Connection Error</h1>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
          <button
            type="button"
            onClick={fetchPortfolio}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm btn-gradient"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      <Navbar shortName={data.profile?.shortName || 'Jegadeesh'} />
      <main>
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} timeline={data.timeline} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <CertificationsSection certifications={data.certifications} />
        <ExperienceSection timeline={data.timeline} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
      <ScrollToTop />
    </div>
  );
}
