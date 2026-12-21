import { useState, useEffect } from 'react';
import type { Event } from '../types/event';
import { getEvent } from '../services/events';

export function useEvent(id: string) {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function fetchEvent() {
      if (!id) {
        setLoading(false);
        setError('No event id');
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const data = await getEvent(id);
        if (!ignore) setEvent(data);
      } catch (err) {
        if (!ignore) setError(err instanceof Error ? err.message : 'Event not found');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchEvent();

    return () => {
      ignore = true;
    };
  }, [id]);

  return { event, loading, error };
}