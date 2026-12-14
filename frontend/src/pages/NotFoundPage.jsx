import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('404 - Page Not Found | Jegadeesh M');

  return (
    <div className="min-h-screen bg-[#030712] relative flex items-center justify-center p-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="relative text-center max-w-md glass-panel rounded-3xl p-8 sm:p-10">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mb-5">
          <Compass className="w-8 h-8 text-cyan-300" />
        </div>
        <p className="text-6xl font-extrabold gradient-text">404</p>
        <h1 className="mt-3 text-2xl font-bold text-white">Route Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm btn-gradient"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Portfolio
        </Link>
      </div>
    </div>
  );
}
