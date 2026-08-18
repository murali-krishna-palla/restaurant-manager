import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-sm hover:shadow-md hover:brightness-105',
  secondary:
    'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  danger:
    'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-sm hover:shadow-md',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  size = 'md',
  ...props
}) {
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:ring-offset-2
        disabled:opacity-50 disabled:pointer-events-none
        transition-colors duration-200
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
}
