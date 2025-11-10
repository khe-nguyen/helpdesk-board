'use client';

export default function StatusFilter({ value, onChange }) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-sm">Status:</span>
      <select className="rounded border px-2 py-1" value={value} onChange={(e) => onChange(e.target.value)}>
        <option>All</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>On Hold</option>
        <option>Resolved</option>
      </select>
    </label>
  );
}
