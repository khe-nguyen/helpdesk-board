'use client';

export default function PriorityFilter({ value, onChange }) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-sm">Priority:</span>
      <select className="rounded border px-2 py-1" value={value} onChange={(e) => onChange(e.target.value)}>
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>
    </label>
  );
}
