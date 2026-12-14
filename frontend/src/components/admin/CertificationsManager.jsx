import { useState } from 'react';
import { Award, Edit2, Plus, Trash2, X } from 'lucide-react';
import api from '../../services/api';

const EMPTY_FORM = {
  title: '',
  issuer: '',
  status: 'Completed',
  issueDate: '',
  credentialId: '',
  credentialUrl: '',
  description: '',
  order: 0,
};

export default function CertificationsManager({ certifications, onRefresh, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const startEdit = (cert) => {
    setEditingId(cert._id);
    setForm({
      title: cert.title || '',
      issuer: cert.issuer || '',
      status: cert.status || 'Completed',
      issueDate: cert.issueDate || '',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      description: cert.description || '',
      order: cert.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/certifications/${editingId}`, form);
        notify('success', 'Certification updated.');
      } else {
        await api.post('/certifications', form);
        notify('success', 'Certification added.');
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to save certification.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete certification "${title}"?`)) return;
    try {
      await api.delete(`/certifications/${id}`);
      notify('success', 'Certification removed.');
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to delete certification.');
    }
  };

  return (
    <div className="grid xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className="xl:col-span-5 glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingId ? 'Edit Certification' : 'Add Certification'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          )}
        </div>

        <input
          type="text"
          required
          placeholder="Certification Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <input
          type="text"
          required
          placeholder="Issuing Organization (e.g. Cisco)"
          value={form.issuer}
          onChange={(e) => setForm({ ...form, issuer: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <div className="grid grid-cols-2 gap-3">
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          >
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
          </select>

          <input
            type="text"
            placeholder="Date / Year (e.g. 2025)"
            value={form.issueDate}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <input
          type="url"
          placeholder="Credential Verification URL (optional)"
          value={form.credentialUrl}
          onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <textarea
          rows={3}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm btn-gradient disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Saving...' : editingId ? 'Update Certification' : 'Add Certification'}
        </button>
      </form>

      <div className="xl:col-span-7 space-y-4">
        {certifications.map((cert) => (
          <div key={cert._id} className="glass-card rounded-2xl p-5 flex items-start justify-between gap-4">
            <div className="flex gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-white">{cert.title}</h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                    {cert.status}
                  </span>
                </div>
                <p className="text-xs text-purple-300 mt-0.5">
                  {cert.issuer} {cert.issueDate ? `• ${cert.issueDate}` : ''}
                </p>
                {cert.description && (
                  <p className="text-xs text-slate-400 mt-2">{cert.description}</p>
                )}
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(cert)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cert._id, cert.title)}
                className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
