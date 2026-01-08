import { Medication, MedicationLog } from '../types/medication';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const isToday = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

export const getUpcomingDoses = (medications: Medication[]): Array<{
  medication: Medication;
  time: string;
}> => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  const doses: Array<{ medication: Medication; time: string }> = [];

  medications.forEach(med => {
    if (med.active) {
      med.timeSlots.forEach(time => {
        const [hours, minutes] = time.split(':').map(Number);
        const slotTime = hours * 60 + minutes;
        if (slotTime > currentTime) {
          doses.push({ medication: med, time });
        }
      });
    }
  });

  return doses.sort((a, b) => {
    const timeA = parseInt(a.time.replace(':', ''));
    const timeB = parseInt(b.time.replace(':', ''));
    return timeA - timeB;
  });
};

export const calculateAdherenceRate = (logs: MedicationLog[]): number => {
  const recentLogs = logs.filter(log => {
    const logDate = new Date(log.scheduledTime);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return logDate >= weekAgo && log.status !== 'pending';
  });

  if (recentLogs.length === 0) return 100;

  const takenCount = recentLogs.filter(log => log.status === 'taken').length;
  return Math.round((takenCount / recentLogs.length) * 100);
};

export const getTodayLogs = (logs: MedicationLog[]): MedicationLog[] => {
  return logs.filter(log => isToday(log.scheduledTime));
};
