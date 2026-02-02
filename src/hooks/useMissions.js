/**
 * Hook personnalisé pour les missions
 */

import { useState, useCallback, useEffect } from 'react';
import odooService from '../services/odooService';

export const useMissions = () => {
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMissions = useCallback(async (filters = []) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await odooService.getMissions(filters);
      setMissions(data);
      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createMission = useCallback(async (missionData) => {
    setLoading(true);
    setError(null);
    
    try {
      const id = await odooService.createMission(missionData);
      const newMission = await odooService.getMission(id);
      setMissions([...missions, newMission]);
      return newMission;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [missions]);

  const updateMission = useCallback(async (missionId, missionData) => {
    setLoading(true);
    setError(null);
    
    try {
      await odooService.updateMission(missionId, missionData);
      const updated = await odooService.getMission(missionId);
      setMissions(missions.map(m => m.id === missionId ? updated : m));
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [missions]);

  const deleteMission = useCallback(async (missionId) => {
    setLoading(true);
    setError(null);
    
    try {
      await odooService.deleteMission(missionId);
      setMissions(missions.filter(m => m.id !== missionId));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [missions]);

  return {
    missions,
    loading,
    error,
    fetchMissions,
    createMission,
    updateMission,
    deleteMission,
  };
};
