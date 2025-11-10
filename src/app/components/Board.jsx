'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState({});

  useEffect(() => {
    let mounted = true;
    fetch('/api/tickets')
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        setTickets(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || 'Fetch error');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Live updates: random delay between 6-10s, pick a ticket, tweak status or priority
  useEffect(() => {
    let cancelled = false;
    let timer = null;

    const statuses = ['Open', 'In Progress', 'On Hold', 'Resolved'];
    const priorities = ['Low', 'Medium', 'High', 'Critical'];

    function scheduleNext() {
      const delay = 6000 + Math.floor(Math.random() * 4000);
      timer = setTimeout(() => {
        setTickets((prev) => {
          if (cancelled || prev.length === 0) return prev;
          const idx = Math.floor(Math.random() * prev.length);
          const picked = prev[idx];
          if (!picked) return prev;

          // Decide change: 50% status, 50% priority
          const changeStatus = Math.random() < 0.5;
          let newStatus = picked.status;
          let newPriority = picked.priority;

          if (changeStatus) {
            const currentIndex = statuses.indexOf(picked.status);
            // move forward if possible
            const nextIndex = Math.min(statuses.length - 1, currentIndex + 1);
            if (nextIndex !== currentIndex) newStatus = statuses[nextIndex];
          } else {
            const pIndex = priorities.indexOf(picked.priority);
            // randomly escalate or de-escalate
            const dir = Math.random() < 0.5 ? -1 : 1;
            let nextP = Math.max(0, Math.min(priorities.length - 1, pIndex + dir));
            newPriority = priorities[nextP];
          }

          const updated = prev.map((t, i) =>
            i === idx
              ? { ...t, status: newStatus, priority: newPriority, updatedAt: new Date().toISOString() }
              : t
          );

          return updated;
        });

        if (!cancelled) scheduleNext();
      }, delay);
    }

    scheduleNext();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const visibleTickets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (filters.status !== 'All' && t.status !== filters.status) return false;
      if (filters.priority !== 'All' && t.priority !== filters.priority) return false;
      if (q) {
        const hay = (t.title + ' ' + t.description).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tickets, filters, search]);

  const handleAddToQueue = useCallback((ticketId) => {
    setQueue((prev) => ({ ...prev, [ticketId]: true }));
  }, []);

  const handleRemoveFromQueue = useCallback((ticketId) => {
    setQueue((prev) => {
      const next = { ...prev };
      delete next[ticketId];
      return next;
    });
  }, []);

  const handleClearQueue = useCallback(() => setQueue({}), []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          <StatusFilter value={filters.status} onChange={(val) => setFilters((s) => ({ ...s, status: val }))} />
          <PriorityFilter value={filters.priority} onChange={(val) => setFilters((s) => ({ ...s, priority: val }))} />
        </div>
        <SearchBox value={search} onChange={(val) => setSearch(val)} />
      </div>
      <StatusMessage loading={loading} error={error} isEmpty={!loading && visibleTickets.length === 0} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <TicketList tickets={visibleTickets} onAddToQueue={handleAddToQueue} queueMap={queue} />
        </div>
        <aside className="md:col-span-1">
          <MyQueueSummary
            tickets={tickets}
            queueMap={queue}
            onRemove={handleRemoveFromQueue}
            onClear={handleClearQueue}
          />
        </aside>
      </div>
    </div>
  );
}
