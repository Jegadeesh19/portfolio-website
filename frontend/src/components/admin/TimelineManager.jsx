import { useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import api from '../../services/api';

const TYPES = ['Education', 'Experience', 'Training', 'Achievement'];

const EMPTY_FORM = {
  type: 'Experience',
  title: '',
  organization: '',
  location: '',
  period: '',
  scoreOrGrade: '',
  description: '',
  highlightsText: '',
  order: 0,
};

export default function TimelineManager({ timeline, onRefresh, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      type: item.type,
      title: item.title || '',
      organization: item.organization || '',
      location: item.location || '',
      period: item.period || '',
      scoreOrGrade: item.scoreOrGrade || '',
      description: item.description || '',
      highlightsText: (item.highlights || []).join('\n'),
      order: item.order || 0,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      type: form.type,
      title: form.title.trim(),
      organization: form.organization.trim(),
      location: form.location.trim(),
      period: form.period.trim(),
      scoreOrGrade: form.scoreOrGrade.trim(),
      description: form.description.trim(),
      highlights: form.highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.put(`/timeline/${editingId}`, payload);
        notify('success', 'Timeline entry updated.');
      } else {
        await api.post('/timeline', payload);
        notify('success', 'Timeline entry added.');
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to save timeline entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/timeline/${id}`);
      notify('success', 'Timeline entry deleted.');
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to delete timeline entry.');
    }
  };

  return (
    <div className="grid xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className="xl:col-span-5 glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingId ? 'Edit Timeline Item' : 'Add Experience / Education'}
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

        <div className="grid grid-cols-2 gap-3">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Order"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Title (e.g. BE Computer Science & Engineering)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <input
          type="text"
          required
          placeholder="Organization / Institution"
          value={form.organization}
          onChange={(e) => setForm({ ...form, organization: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Period (e.g. 2023 - 2027)"
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Grade / Score (optional)"
            value={form.scoreOrGrade}
            onChange={(e) => setForm({ ...form, scoreOrGrade: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <input
          type="text"
          placeholder="Location (optional)"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <textarea
          rows={3}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <textarea
          rows={2}
          placeholder="Bullet highlights (one per line)"
          value={form.highlightsText}
          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm btn-gradient disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Saving...' : editingId ? 'Update Entry' : 'Add Entry'}
        </button>
      </form>

      <div className="xl:col-span-7 space-y-4">
        {timeline.map((item) => (
          <div key={item._id} className="glass-card rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/25">
                  {item.type}
                </span>
                {item.period && (
                  <span className="text-xs font-mono text-slate-400">{item.period}</span>
                )}
                {item.scoreOrGrade && (
                  <span className="text-xs font-mono text-purple-300">{item.scoreOrGrade}</span>
                )}
              </div>
              <h3 className="font-bold text-white">{item.title}</h3>
              <p className="text-xs text-cyan-300 mt-0.5">{item.organization}</p>
              {item.description && (
                <p className="text-xs text-slate-400 mt-2">{item.description}</p>
              )}
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id, item.title)}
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
