'use client';

export default function StatusMessage({ loading, error, isEmpty }) {
  if (loading) return <div className="text-sm text-zinc-500">Loading…</div>;
  if (error) return <div className="text-sm text-red-600">Unable to load tickets.</div>;
  if (isEmpty) return <div className="text-sm text-zinc-500">No tickets match your filters.</div>;
  return null;
}
