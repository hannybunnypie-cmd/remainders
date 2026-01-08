import { Pill, Clock, Calendar, CreditCard as Edit2, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { Medication } from '../types/medication';
import { formatTime, formatDate } from '../utils/medicationHelpers';

interface MedicationCardProps {
  medication: Medication;
  onEdit: () => void;
  onDelete: () => void;
  onToggleActive: () => void;
}

export const MedicationCard = ({ medication, onEdit, onDelete, onToggleActive }: MedicationCardProps) => {
  return (
    <div className={`bg-white rounded-2xl shadow-lg border-2 transition-all hover:shadow-xl ${
      medication.active ? 'border-emerald-100' : 'border-gray-200 opacity-60'
    }`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-start gap-3">
            <div className={`p-3 rounded-xl ${
              medication.active
                ? 'bg-gradient-to-br from-emerald-100 to-teal-100'
                : 'bg-gray-100'
            }`}>
              <Pill className={`w-6 h-6 ${
                medication.active ? 'text-emerald-600' : 'text-gray-400'
              }`} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{medication.medicationName}</h3>
              <p className="text-gray-600 font-medium">{medication.patientName}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onToggleActive}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title={medication.active ? 'Deactivate' : 'Activate'}
            >
              {medication.active ? (
                <ToggleRight className="w-5 h-5 text-emerald-600" />
              ) : (
                <ToggleLeft className="w-5 h-5 text-gray-400" />
              )}
            </button>
            <button
              onClick={onEdit}
              className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <span className="font-semibold">Dosage:</span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-medium">
              {medication.dosage}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <span className="font-semibold">Frequency:</span>
            <span>{medication.frequency}</span>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="font-semibold text-gray-700">Times:</span>
            {medication.timeSlots.map((time, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-teal-50 text-teal-700 rounded-lg font-medium text-sm"
              >
                {formatTime(time)}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Calendar className="w-4 h-4" />
            <span>
              {formatDate(medication.startDate)}
              {medication.endDate && ` - ${formatDate(medication.endDate)}`}
            </span>
          </div>

          {medication.notes && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">{medication.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
