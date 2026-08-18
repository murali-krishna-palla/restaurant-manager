const BADGE = {
  AVAILABLE:  { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-600/10' },
  OCCUPIED:   { bg: 'bg-red-50',     text: 'text-red-700',     ring: 'ring-red-600/10' },
  RESERVED:   { bg: 'bg-amber-50',   text: 'text-amber-800',   ring: 'ring-amber-600/10' },
  CLEANING:   { bg: 'bg-indigo-50',  text: 'text-indigo-700',  ring: 'ring-indigo-600/10' },
  DRAFT:      { bg: 'bg-slate-100',  text: 'text-slate-600',   ring: 'ring-slate-500/10' },
  PLACED:     { bg: 'bg-amber-50',   text: 'text-amber-800',   ring: 'ring-amber-600/10' },
  CONFIRMED:  { bg: 'bg-blue-50',    text: 'text-blue-700',    ring: 'ring-blue-600/10' },
  PREPARING:  { bg: 'bg-orange-50',  text: 'text-orange-800',  ring: 'ring-orange-600/10' },
  READY:      { bg: 'bg-violet-50',  text: 'text-violet-700',  ring: 'ring-violet-600/10' },
  SERVED:     { bg: 'bg-cyan-50',    text: 'text-cyan-800',    ring: 'ring-cyan-600/10' },
  COMPLETED:  { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-600/10' },
  CANCELLED:  { bg: 'bg-red-50',     text: 'text-red-700',     ring: 'ring-red-600/10' },
  UNPAID:     { bg: 'bg-red-50',     text: 'text-red-700',     ring: 'ring-red-600/10' },
  PAID:       { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-600/10' },
};

export default function StatusBadge({ status }) {
  const s = BADGE[status] || { bg: 'bg-slate-100', text: 'text-slate-600', ring: 'ring-slate-500/10' };
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide
        ring-1 ring-inset ${s.bg} ${s.text} ${s.ring}
      `}
    >
      {status}
    </span>
  );
}
