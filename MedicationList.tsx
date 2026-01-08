import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Medication } from '../types/medication';
import { MedicationCard } from './MedicationCard';
import { MedicationForm } from './MedicationForm';

interface MedicationListProps {
  medications: Medication[];
  onAdd: (medication: Omit<Medication, 'id' | 'createdAt'>) => void;
  onUpdate: (id: string, updates: Partial<Medication>) => void;
  onDelete: (id: string) => void;
}

export const MedicationList = ({ medications, onAdd, onUpdate, onDelete }: MedicationListProps) => {
  const [showForm, setShowForm] = useState(false);
  const [editingMedication, setEditingMedication] = useState<Medication | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterActive, setFilterActive] = useState<'all' | 'active' | 'inactive'>('all');

  const filteredMedications = medications.filter(med => {
    const matchesSearch =
      med.medicationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.patientName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterActive === 'all' ||
      (filterActive === 'active' && med.active) ||
      (filterActive === 'inactive' && !med.active);

    return matchesSearch && matchesFilter;
  });

  const handleEdit = (medication: Medication) => {
    setEditingMedication(medication);
    setShowForm(true);
  };

  const handleSubmit = (medication: Omit<Medication, 'id' | 'createdAt'>) => {
    if (editingMedication) {
      onUpdate(editingMedication.id, medication);
    } else {
      onAdd(medication);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMedication(undefined);
  };

  const handleToggleActive = (medication: Medication) => {
    onUpdate(medication.id, { active: !medication.active });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Medications</h2>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/30 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Medication
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search medications or patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
          />
        </div>

        <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setFilterActive('all')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              filterActive === 'all'
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterActive('active')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              filterActive === 'active'
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilterActive('inactive')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              filterActive === 'inactive'
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Inactive
          </button>
        </div>
      </div>

      {filteredMedications.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
            <Filter className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No medications found
          </h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || filterActive !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first medication'}
          </p>
          {!searchQuery && filterActive === 'all' && (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/30 transition-all"
            >
              Add Your First Medication
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMedications.map(medication => (
            <MedicationCard
              key={medication.id}
              medication={medication}
              onEdit={() => handleEdit(medication)}
              onDelete={() => onDelete(medication.id)}
              onToggleActive={() => handleToggleActive(medication)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <MedicationForm
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          initialData={editingMedication}
        />
      )}
    </div>
  );
};
