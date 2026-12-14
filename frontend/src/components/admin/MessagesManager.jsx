import { CheckCheck, Mail, MailOpen, Trash2 } from 'lucide-react';
import api from '../../services/api';

export default function MessagesManager({ messages, onRefresh, notify }) {
  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/contact/${id}/status`, { status });
      notify('success', `Message marked as ${status}.`);
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    try {
      await api.delete(`/contact/${id}`);
      notify('success', 'Message deleted.');
      await onRefresh();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Failed to delete message.');
    }
  };

  if (messages.length === 0) {
    return (
      <div className="glass-card rounded-3xl p-12 text-center">
        <Mail className="w-10 h-10 text-slate-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white">No Contact Messages Yet</h3>
        <p className="text-sm text-slate-400 mt-1">
          Messages submitted through the portfolio contact form will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => {
        const unread = msg.status === 'unread';
        return (
          <div
            key={msg._id}
            className={`glass-card rounded-2xl p-5 border ${
              unread ? 'border-cyan-400/40 bg-cyan-500/[0.04]' : 'border-white/10'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                      unread
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                    }`}
                  >
                    {msg.status.toUpperCase()}
                  </span>
                  <h3 className="font-bold text-white">{msg.subject}</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  From <span className="text-slate-200 font-medium">{msg.name}</span> (
                  <a href={`mailto:${msg.email}`} className="text-cyan-300 hover:underline">
                    {msg.email}
                  </a>
                  ) &bull; {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {unread ? (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(msg._id, 'read')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-cyan-300 border border-white/10"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Mark Read
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(msg._id, 'unread')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 border border-white/10"
                  >
                    <MailOpen className="w-3.5 h-3.5" /> Mark Unread
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(msg._id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-xs text-rose-200 border border-rose-400/25"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-200 whitespace-pre-line bg-slate-950/50 rounded-xl p-4 border border-white/5">
              {msg.message}
            </p>
          </div>
        );
      })}
    </div>
  );
}
