import { useState, useEffect, useCallback } from 'react';
import { incidentService } from '../services/incidentService';

/**
 * Hook for fetching and managing incidents list
 */
export const useIncidents = (filter = 'all') => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await incidentService.getAllIncidents(filter);
      setIncidents(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetch(); }, [fetch]);

  return { incidents, loading, error, refetch: fetch };
};

/**
 * Hook for a single incident
 */
export const useIncident = (id) => {
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await incidentService.getIncidentById(id);
      setIncident(data);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetch(); }, [fetch]);

  const updateStatus = async (status) => {
    const updated = await incidentService.updateStatus(id, status);
    setIncident(updated);
    return updated;
  };

  return { incident, loading, refetch: fetch, updateStatus };
};
