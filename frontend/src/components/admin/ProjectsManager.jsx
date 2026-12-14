import { useState } from 'react';
import { Edit2, ExternalLink, Github, Plus, Trash2, Upload, X } from 'lucide-react';
import api, { resolveAssetUrl } from '../../services/api';

const EMPTY_FORM = {
  title: '',
  category: 'Full Stack',
  shortDescription: '',
  description: '',
  technologiesText: '',
  highlightsText: '',
  image: '',
  githubUrl: '',
  liveUrl: '',
  featured: true,
  order: 0,
};

export default function ProjectsManager({ projects, onRefresh, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      category: p.category || 'Full Stack',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      technologiesText: (p.technologies || []).join(', '),
      highlightsText: (p.highlights || []).join('\n'),
      image: p.image || '',
      githubUrl: p.githubUrl || '',
      liveUrl: p.liveUrl || '',
      featured: Boolean(p.featured),
      order: p.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const { data } = await api.post('/projects/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((prev) => ({ ...prev, image: data.url }));
      notify('success', 'Project image uploaded.');
    } catch (err) {
      notify('error', err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      category: form.category.trim() || 'Full Stack',
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      technologies: form.technologiesText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      highlights: form.highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      image: form.image.trim(),
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      featured: form.featured,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        notify('success', 'Project updated successfully.');
      } else {
        await api.post('/projects', payload);
        notify('success', 'Project added successfully.');
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    try {
      await api.delete(`/projects/${id}`);
      notify('success', 'Project deleted.');
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to delete project.');
    }
  };

  return (
    <div className="grid xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className="xl:col-span-5 glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingId ? 'Edit Project' : 'Add New Project'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
          )}
        </div>

        <input
          type="text"
          required
          placeholder="Project Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Category (e.g. Networking)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
          <input
            type="number"
            placeholder="Order"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <textarea
          rows={2}
          required
          placeholder="Short summary for project card"
          value={form.shortDescription}
          onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <textarea
          rows={3}
          required
          placeholder="Detailed project description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <input
          type="text"
          placeholder="Technologies (comma-separated: React, FastAPI, MongoDB)"
          value={form.technologiesText}
          onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <textarea
          rows={2}
          placeholder="Key highlights (one per line)"
          value={form.highlightsText}
          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Image URL or upload"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
            />
            <label className="cursor-pointer px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? '...' : 'Upload'}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
        </div>

        <input
          type="url"
          placeholder="GitHub Repository URL (optional)"
          value={form.githubUrl}
          onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <input
          type="url"
          placeholder="Live Demo URL (only shown if provided)"
          value={form.liveUrl}
          onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm btn-gradient disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
        </button>
      </form>

      <div className="xl:col-span-7 space-y-4">
        {projects.map((p) => (
          <div
            key={p._id}
            className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row gap-4 justify-between"
          >
            <div className="flex gap-4">
              {p.image && (
                <img
                  src={resolveAssetUrl(p.image)}
                  alt={p.title}
                  className="w-24 h-20 rounded-xl object-cover border border-white/10 shrink-0"
                />
              )}
              <div>
                <span className="text-[11px] font-mono text-cyan-300">{p.category}</span>
                <h3 className="font-bold text-white">{p.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.shortDescription}</p>
                <div className="flex flex-wrap gap-2 mt-2 text-xs text-slate-400">
                  {p.githubUrl && (
                    <span className="inline-flex items-center gap-1">
                      <Github className="w-3 h-3" /> GitHub
                    </span>
                  )}
                  {p.liveUrl && (
                    <span className="inline-flex items-center gap-1 text-cyan-300">
                      <ExternalLink className="w-3 h-3" /> Live URL
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(p)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/10"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p._id, p.title)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-xs text-rose-200 border border-rose-400/25"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
