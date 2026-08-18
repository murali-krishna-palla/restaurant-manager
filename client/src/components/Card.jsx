import { motion } from 'framer-motion';

export default function Card({ title, value, sub, icon, trend, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`
        relative overflow-hidden rounded-2xl bg-white
        border border-black/[0.04] shadow-premium-sm
        p-5 sm:p-6
        ${className}
      `}
    >
      {/* subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-400/0 via-orange-400/60 to-orange-400/0" />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 truncate">
            {value}
          </p>
          {sub && (
            <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{sub}</p>
          )}
          {trend && (
            <p className={`mt-2 text-xs font-medium ${trend.positive ? 'text-emerald-600' : 'text-red-500'}`}>
              {trend.label}
            </p>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
