'use client';

import TicketCard from './TicketCard';

export default function TicketList({ tickets, onAddToQueue, queueMap }) {
  return (
    <ul className="space-y-3">
      {tickets.map((ticket) => (
        <li key={ticket.id}>
          <TicketCard ticket={ticket} onAdd={() => onAddToQueue(ticket.id)} isQueued={!!queueMap[ticket.id]} />
        </li>
      ))}
    </ul>
  );
}
