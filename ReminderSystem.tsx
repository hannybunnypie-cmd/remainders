import { useState, useEffect } from 'react';
import { Bell, Check, X, Clock } from 'lucide-react';
import { Medication, MedicationLog } from '../types/medication';
import { formatTime } from '../utils/medicationHelpers';

interface ReminderSystemProps {
  medications: Medication[];
  logs: MedicationLog[];
  onLogDose: (medicationId: string, status: 'taken' | 'skipped') => void;
}

interface ReminderNotification {
  medication: Medication;
  time: string;
  shown: boolean;
}

export const ReminderSystem = ({ medications, logs, onLogDose }: ReminderSystemProps) => {
  const [activeReminders, setActiveReminders] = useState<ReminderNotification[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const now = currentTime;
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTimeString = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;

    const newReminders: ReminderNotification[] = [];

    medications.forEach(med => {
      if (med.active) {
        med.timeSlots.forEach(time => {
          if (time === currentTimeString) {
            const alreadyLogged = logs.some(
              log =>
                log.medicationId === med.id &&
                new Date(log.scheduledTime).getHours() === currentHour &&
                new Date(log.scheduledTime).getMinutes() === currentMinute &&
                log.status !== 'pending'
            );

            if (!alreadyLogged) {
              const alreadyShown = activeReminders.some(
                r => r.medication.id === med.id && r.time === time
              );

              if (!alreadyShown) {
                newReminders.push({ medication: med, time, shown: false });
              }
            }
          }
        });
      }
    });

    if (newReminders.length > 0) {
      setActiveReminders(prev => [...prev, ...newReminders]);
    }
  }, [currentTime, medications, logs, activeReminders]);

  const handleDismiss = (medicationId: string, time: string) => {
    setActiveReminders(prev =>
      prev.filter(r => !(r.medication.id === medicationId && r.time === time))
    );
  };

  const handleTaken = (medicationId: string, time: string) => {
    onLogDose(medicationId, 'taken');
    handleDismiss(medicationId, time);
  };

  const handleSkipped = (medicationId: string, time: string) => {
    onLogDose(medicationId, 'skipped');
    handleDismiss(medicationId, time);
  };

  if (activeReminders.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3 max-w-md">
      {activeReminders.map((reminder, index) => (
        <div
          key={`${reminder.medication.id}-${reminder.time}`}
          className="bg-white rounded-2xl shadow-2xl border-2 border-emerald-200 p-5 animate-bounce"
          style={{ animationDuration: '2s', animationIterationCount: '3' }}
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 text-lg">
                Medication Reminder
              </h4>
              <p className="text-gray-600 text-sm">Time to take your medicine</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 mb-4">
            <p className="font-bold text-gray-900 text-lg">
              {reminder.medication.medicationName}
            </p>
            <p className="text-gray-700">{reminder.medication.patientName}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <span className="font-semibold">{reminder.medication.dosage}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatTime(reminder.time)}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleSkipped(reminder.medication.id, reminder.time)}
              className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Skip
            </button>
            <button
              onClick={() => handleTaken(reminder.medication.id, reminder.time)}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              Taken
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
