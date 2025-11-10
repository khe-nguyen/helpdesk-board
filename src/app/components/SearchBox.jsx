'use client';

export default function SearchBox({ value, onChange }) {
  return (
    <div className="flex items-center">
      <input
        className="w-full rounded border px-3 py-2"
        placeholder="Search tickets..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
