import { motion } from 'framer-motion';

export default function Card({ title, value, sub }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="rounded-xl border p-5 motion-fade"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'rgba(15,23,42,0.04)' }}
    >
      <p className="text-sm muted">{title}</p>
      <p className="text-2xl font-extrabold mt-1">{value}</p>
      {sub && <p className="text-xs muted mt-1">{sub}</p>}
    </motion.div>
  );
}
