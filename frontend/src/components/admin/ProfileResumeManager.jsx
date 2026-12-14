import { useEffect, useState } from 'react';
import { Download, FileText, Save, Upload } from 'lucide-react';
import api, { resolveAssetUrl } from '../../services/api';

export default function ProfileResumeManager({ profile, onRefresh, notify }) {
  const [form, setForm] = useState({
    name: '',
    shortName: '',
    role: '',
    headline: '',
    typingRolesText: '',
    shortIntro: '',
    aboutMe: '',
    profileImage: '',
    email: '',
    phone: '',
    location: '',
    github: '',
    linkedin: '',
  });
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setForm({
      name: profile.name || '',
      shortName: profile.shortName || '',
      role: profile.role || '',
      headline: profile.headline || '',
      typingRolesText: (profile.typingRoles || []).join(', '),
      shortIntro: profile.shortIntro || '',
      aboutMe: profile.aboutMe || '',
      profileImage: profile.profileImage || '',
      email: profile.contact?.email || '',
      phone: profile.contact?.phone || '',
      location: profile.contact?.location || '',
      github: profile.contact?.github || '',
      linkedin: profile.contact?.linkedin || '',
    });
  }, [profile]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/profile', {
        name: form.name.trim(),
        shortName: form.shortName.trim(),
        role: form.role.trim(),
        headline: form.headline.trim(),
        typingRoles: form.typingRolesText
          .split(',')
          .map((r) => r.trim())
          .filter(Boolean),
        shortIntro: form.shortIntro.trim(),
        aboutMe: form.aboutMe.trim(),
        profileImage: form.profileImage.trim(),
        contact: {
          email: form.email.trim(),
          phone: form.phone.trim(),
          location: form.location.trim(),
          github: form.github.trim(),
          linkedin: form.linkedin.trim(),
        },
      });
      notify('success', 'Profile & About Me updated.');
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploadingPhoto(true);
    try {
      await api.post('/profile/image', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      notify('success', 'Profile image uploaded.');
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to upload profile photo.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('resume', file);
    setUploadingResume(true);
    try {
      await api.post('/profile/resume', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      notify('success', 'Resume PDF uploaded successfully.');
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Resume upload failed.');
    } finally {
      setUploadingResume(false);
    }
  };

  const resumeInfo = profile?.resumeFile;

  return (
    <div className="grid xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSaveProfile} className="xl:col-span-8 glass-card rounded-3xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white">Profile, Hero &amp; About Me</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Navbar Brand Name</label>
            <input
              type="text"
              value={form.shortName}
              onChange={(e) => setForm({ ...form, shortName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Role Subtitle</label>
          <input
            type="text"
            required
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Hero Headline</label>
          <input
            type="text"
            required
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Typing Animation Roles (comma-separated)
          </label>
          <input
            type="text"
            value={form.typingRolesText}
            onChange={(e) => setForm({ ...form, typingRolesText: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Hero Short Introduction</label>
          <textarea
            rows={2}
            value={form.shortIntro}
            onChange={(e) => setForm({ ...form, shortIntro: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">About Me Section</label>
          <textarea
            rows={4}
            required
            value={form.aboutMe}
            onChange={(e) => setForm({ ...form, aboutMe: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <div className="pt-2 border-t border-white/10 grid sm:grid-cols-2 gap-4">
          <input
            type="email"
            placeholder="Contact Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
          <input
            type="url"
            placeholder="GitHub Profile URL"
            value={form.github}
            onChange={(e) => setForm({ ...form, github: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
          <input
            type="url"
            placeholder="LinkedIn Profile URL"
            value={form.linkedin}
            onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm btn-gradient disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving Changes...' : 'Save Profile Changes'}
        </button>
      </form>

      <div className="xl:col-span-4 space-y-6">
        {/* Profile Photo Card */}
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Profile Image</h3>
          <div className="aspect-square max-w-[200px] mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-white/10 flex items-center justify-center">
            {profile?.profileImage ? (
              <img
                src={resolveAssetUrl(profile.profileImage)}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl font-extrabold gradient-text">JM</span>
            )}
          </div>
          <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white">
            <Upload className="w-4 h-4" />
            {uploadingPhoto ? 'Uploading...' : 'Upload New Photo'}
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>

        {/* Resume File Card */}
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Resume PDF</h3>
              <p className="text-xs text-slate-400">Served on public Download button</p>
            </div>
          </div>

          {resumeInfo?.originalName && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-xs space-y-1">
              <p className="text-slate-200 font-medium truncate">{resumeInfo.originalName}</p>
              <p className="text-slate-400 font-mono">
                {resumeInfo.size ? `${Math.round(resumeInfo.size / 1024)} KB` : ''}
                {resumeInfo.updatedAt
                  ? ` • Updated ${new Date(resumeInfo.updatedAt).toLocaleDateString()}`
                  : ''}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold btn-gradient">
              <Upload className="w-4 h-4" />
              {uploadingResume ? 'Uploading PDF...' : 'Upload New Resume (PDF)'}
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={handleResumeUpload}
              />
            </label>

            <a
              href={resolveAssetUrl('/api/profile/resume/download')}
              download
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200"
            >
              <Download className="w-4 h-4" />
              Download Current Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
