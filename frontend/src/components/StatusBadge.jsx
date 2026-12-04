export default function StatusBadge({ status }) {
  const style = { Completed: 'bg-emerald-50 text-emerald-700', Pending: 'bg-amber-50 text-amber-700', Processing: 'bg-blue-50 text-blue-700', Cancelled: 'bg-rose-50 text-rose-700' }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${style[status] || 'bg-slate-100 text-slate-600'}`}>{status}</span>
}
