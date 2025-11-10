'use client';

export default function TicketCard({ ticket, onAdd, isQueued }) {
  const { title, priority, status, assignee, updatedAt } = ticket;

  const updated = new Date(updatedAt).toLocaleString();

  return (
    <div className="rounded-md border p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-zinc-600">{assignee} • <span className="font-mono">{status}</span></p>
        </div>
        <div className="flex flex-col items-end">
          <div className="mb-2 text-sm">Priority: <strong>{priority}</strong></div>
          <div className="text-xs text-zinc-500">Updated: {updated}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm text-zinc-700">{ticket.description}</div>
        <div className="ml-4">
          <button
            className={`rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50`}
            onClick={onAdd}
            disabled={isQueued}
          >
            {isQueued ? 'In My Queue' : 'Add to My Queue'}
          </button>
        </div>
      </div>
      {isQueued && <div className="mt-2 text-xs text-green-600">This ticket is in your queue.</div>}
    </div>
  );
}
