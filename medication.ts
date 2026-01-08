export interface Medication {
  id: string;
  patientName: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  timeSlots: string[];
  startDate: string;
  endDate?: string;
  notes?: string;
  active: boolean;
  createdAt: string;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  scheduledTime: string;
  takenTime?: string;
  status: 'taken' | 'missed' | 'skipped' | 'pending';
  notes?: string;
}

export interface DashboardStats {
  totalMedications: number;
  activeMedications: number;
  todayDoses: number;
  adherenceRate: number;
  upcomingReminders: number;
}
