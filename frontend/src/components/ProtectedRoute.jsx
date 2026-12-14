import { LogOut, ShieldAlert } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoadingScreen from './LoadingScreen';

export default function ProtectedRoute({ children, requireAdmin = true }) {
  const { user, loading, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen message="Verifying session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-panel rounded-3xl p-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center mb-5">
            <ShieldAlert className="w-7 h-7 text-rose-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Administrator Access Required</h1>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            You are signed in as <span className="text-slate-200 font-medium">{user?.email}</span> with role{' '}
            <span className="font-mono text-amber-300">{user?.role}</span>. Only administrator accounts can access the portfolio dashboard.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10"
            >
              Back to Portfolio
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-rose-500/20 border border-rose-400/30 text-rose-200 hover:bg-rose-500/30"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
