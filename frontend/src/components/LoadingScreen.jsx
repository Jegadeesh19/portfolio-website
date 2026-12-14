import { motion } from 'framer-motion';

export default function LoadingScreen({ message = 'Loading portfolio...' }) {
  return (
    <div className="min-h-screen bg-[#030712] flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
        className="w-11 h-11 rounded-full border-2 border-white/10 border-t-cyan-400 border-r-purple-500"
      />
      <p className="text-sm font-mono text-slate-400">{message}</p>
    </div>
  );
}
