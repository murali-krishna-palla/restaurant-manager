import { motion } from 'framer-motion';

export default function Button({ children, className = '', ...props }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -2 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-[color:var(--color-brand-500)] text-white ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
