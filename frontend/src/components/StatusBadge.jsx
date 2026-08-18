const BADGE = {
  AVAILABLE: { bg: '#d1fae5', color: '#065f46' },
  OCCUPIED: { bg: '#fee2e2', color: '#991b1b' },
  RESERVED: { bg: '#fff7ed', color: '#92400e' },
  CLEANING: { bg: '#eef2ff', color: '#3730a3' },
  DRAFT: { bg: '#f3f4f6', color: '#374151' },
  PLACED: { bg: '#fff7ed', color: '#92400e' },
  CONFIRMED: { bg: '#eff6ff', color: '#1e3a8a' },
  PREPARING: { bg: '#fff7ed', color: '#92400e' },
  READY: { bg: '#f5f3ff', color: '#6d28d9' },
  SERVED: { bg: '#ecfeff', color: '#0f766e' },
  COMPLETED: { bg: '#d1fae5', color: '#065f46' },
  CANCELLED: { bg: '#fee2e2', color: '#991b1b' },
  UNPAID: { bg: '#fee2e2', color: '#991b1b' },
  PAID: { bg: '#d1fae5', color: '#065f46' },
};

export default function StatusBadge({ status }) {
  const s = BADGE[status] || { bg: '#f3f4f6', color: '#374151' };
  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
}
