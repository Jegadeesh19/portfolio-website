import { useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import api from '../../services/api';

const CATEGORIES = [
  'Programming',
  'Frontend',
  'Backend',
  'Networking',
  'Cybersecurity',
  'Tools',
];

const EMPTY_FORM = {
  name: '',
  category: 'Programming',
  proficiency: '',
  levelLabel: '',
  order: 0,
};

export default function SkillsManager({ skills, onRefresh, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const startEdit = (skill) => {
    setEditingId(skill._id);
    setForm({
      name: skill.name,
      category: skill.category,
      proficiency:
        skill.proficiency !== null && skill.proficiency !== undefined
          ? String(skill.proficiency)
          : '',
      levelLabel: skill.levelLabel || '',
      order: skill.order || 0,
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
      name: form.name.trim(),
      category: form.category,
      proficiency: form.proficiency === '' ? null : Number(form.proficiency),
      levelLabel: form.levelLabel.trim(),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.put(`/skills/${editingId}`, payload);
        notify('success', 'Skill updated.');
      } else {
        await api.post('/skills', payload);
        notify('success', 'Skill added.');
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove skill "${name}"?`)) return;
    try {
      await api.delete(`/skills/${id}`);
      notify('success', 'Skill removed.');
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to delete skill.');
    }
  };

  return (
    <div className="grid xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className="xl:col-span-4 glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingId ? 'Edit Skill' : 'Add Technical Skill'}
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
          placeholder="Skill Name (e.g. FastAPI)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Proficiency % (leave blank to hide progress bar)
          </label>
          <input
            type="number"
            min={0}
            max={100}
            placeholder="Optional (0 - 100)"
            value={form.proficiency}
            onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
          />
        </div>

        <input
          type="text"
          placeholder="Level Label (optional, e.g. Core, Learning)"
          value={form.levelLabel}
          onChange={(e) => setForm({ ...form, levelLabel: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-white"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm btn-gradient disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Add Skill'}
        </button>
      </form>

      <div className="xl:col-span-8 grid sm:grid-cols-2 gap-4">
        {CATEGORIES.map((category) => {
          const items = skills.filter((s) => s.category === category);
          return (
            <div key={category} className="glass-card rounded-2xl p-5">
              <h3 className="font-bold text-white text-sm mb-3 text-cyan-300">
                {category} ({items.length})
              </h3>
              <div className="space-y-2">
                {items.map((skill) => (
                  <div
                    key={skill._id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs"
                  >
                    <div>
                      <span className="font-medium text-white">{skill.name}</span>
                      {skill.proficiency !== null && skill.proficiency !== undefined && (
                        <span className="ml-2 font-mono text-cyan-300">
                          {skill.proficiency}%
                        </span>
                      )}
                      {skill.levelLabel && (
                        <span className="ml-2 font-mono text-slate-400">
                          [{skill.levelLabel}]
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(skill)}
                        aria-label={`Edit ${skill.name}`}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(skill._id, skill.name)}
                        aria-label={`Delete ${skill.name}`}
                        className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
