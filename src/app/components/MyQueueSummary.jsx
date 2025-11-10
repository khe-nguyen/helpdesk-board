'use client';

export default function MyQueueSummary({ tickets, queueMap, onRemove, onClear }) {
  const queuedIds = Object.keys(queueMap);
  const queuedTickets = queuedIds.map((id) => tickets.find((t) => t.id === id)).filter(Boolean);

  return (
    <div className="rounded-md border p-4">
      <h4 className="mb-2 text-lg font-semibold">My Queue ({queuedTickets.length})</h4>
      {queuedTickets.length === 0 ? (
        <div className="text-sm text-zinc-500">No tickets in your queue.</div>
      ) : (
        <ul className="space-y-2">
          {queuedTickets.map((t) => (
            <li key={t.id} className="flex items-center justify-between">
              <span className="text-sm">{t.title}</span>
              <div className="flex items-center gap-2">
                <button className="text-sm text-red-600" onClick={() => onRemove(t.id)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4">
        <button className="rounded bg-red-600 px-3 py-1 text-sm text-white disabled:opacity-50" onClick={onClear} disabled={queuedTickets.length===0}>
          Clear Queue
        </button>
      </div>
    </div>
  );
}
