import { useState, useEffect } from 'react';
import { Medication, MedicationLog } from '../types/medication';
import { generateId } from '../utils/medicationHelpers';

const MEDICATIONS_KEY = 'medications';
const LOGS_KEY = 'medication_logs';

export const useMedications = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [logs, setLogs] = useState<MedicationLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedMedications = localStorage.getItem(MEDICATIONS_KEY);
    const savedLogs = localStorage.getItem(LOGS_KEY);

    if (savedMedications) {
      setMedications(JSON.parse(savedMedications));
    }
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(MEDICATIONS_KEY, JSON.stringify(medications));
    }
  }, [medications, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
    }
  }, [logs, loading]);

  const addMedication = (medication: Omit<Medication, 'id' | 'createdAt'>) => {
    const newMedication: Medication = {
      ...medication,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    setMedications(prev => [...prev, newMedication]);
    return newMedication;
  };

  const updateMedication = (id: string, updates: Partial<Medication>) => {
    setMedications(prev =>
      prev.map(med => (med.id === id ? { ...med, ...updates } : med))
    );
  };

  const deleteMedication = (id: string) => {
    setMedications(prev => prev.filter(med => med.id !== id));
    setLogs(prev => prev.filter(log => log.medicationId !== id));
  };

  const addLog = (log: Omit<MedicationLog, 'id'>) => {
    const newLog: MedicationLog = {
      ...log,
      id: generateId()
    };
    setLogs(prev => [...prev, newLog]);
    return newLog;
  };

  const updateLog = (id: string, updates: Partial<MedicationLog>) => {
    setLogs(prev =>
      prev.map(log => (log.id === id ? { ...log, ...updates } : log))
    );
  };

  return {
    medications,
    logs,
    loading,
    addMedication,
    updateMedication,
    deleteMedication,
    addLog,
    updateLog
  };
};
