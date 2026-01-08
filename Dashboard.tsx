import { Activity, CheckCircle2, Clock, Pill, TrendingUp } from 'lucide-react';
import { Medication, MedicationLog } from '../types/medication';
import { calculateAdherenceRate, getUpcomingDoses, getTodayLogs } from '../utils/medicationHelpers';

interface DashboardProps {
  medications: Medication[];
  logs: MedicationLog[];
}

export const Dashboard = ({ medications, logs }: DashboardProps) => {
  const activeMedications = medications.filter(m => m.active);
  const todayLogs = getTodayLogs(logs);
  const adherenceRate = calculateAdherenceRate(logs);
  const upcomingDoses = getUpcomingDoses(medications);
  const takenToday = todayLogs.filter(l => l.status === 'taken').length;

  const stats = [
    {
      label: 'Active Medications',
      value: activeMedications.length,
      total: medications.length,
      icon: Pill,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600'
    },
    {
      label: "Today's Doses",
      value: takenToday,
      total: todayLogs.length,
      icon: CheckCircle2,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      label: 'Adherence Rate',
      value: `${adherenceRate}%`,
      icon: TrendingUp,
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600'
    },
    {
      label: 'Upcoming Today',
      value: upcomingDoses.length,
      icon: Clock,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600">Track medication adherence and schedules</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 ${stat.bgColor} rounded-xl`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  {stat.total !== undefined && (
                    <p className="text-lg text-gray-500">/ {stat.total}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {upcomingDoses.length > 0 && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            Upcoming Reminders Today
          </h3>
          <div className="space-y-3">
            {upcomingDoses.slice(0, 5).map((dose, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {dose.medication.medicationName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {dose.medication.patientName} • {dose.medication.dosage}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-amber-600 text-lg">
                    {dose.time.split(':').map(Number).reduce((h, m) => {
                      const hour = h % 12 || 12;
                      return `${hour}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
