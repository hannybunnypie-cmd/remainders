import { useState } from 'react';
import { Activity, Pill, LayoutDashboard } from 'lucide-react';
import { useMedications } from './hooks/useMedications';
import { Dashboard } from './components/Dashboard';
import { MedicationList } from './components/MedicationList';
import { ReminderSystem } from './components/ReminderSystem';

type View = 'dashboard' | 'medications';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const {
    medications,
    logs,
    loading,
    addMedication,
    updateMedication,
    deleteMedication,
    addLog
  } = useMedications();

  const handleLogDose = (medicationId: string, status: 'taken' | 'skipped') => {
    addLog({
      medicationId,
      scheduledTime: new Date().toISOString(),
      status,
      takenTime: status === 'taken' ? new Date().toISOString() : undefined
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <nav className="bg-white/80 backdrop-blur-md border-b-2 border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                <Activity className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  MediTrack
                </h1>
                <p className="text-xs text-gray-600 font-medium">Medication Management</p>
              </div>
            </div>

            <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                  currentView === 'dashboard'
                    ? 'bg-white text-emerald-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('medications')}
                className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                  currentView === 'medications'
                    ? 'bg-white text-emerald-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Pill className="w-4 h-4" />
                Medications
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' ? (
          <Dashboard medications={medications} logs={logs} />
        ) : (
          <MedicationList
            medications={medications}
            onAdd={addMedication}
            onUpdate={updateMedication}
            onDelete={deleteMedication}
          />
        )}
      </main>

      <ReminderSystem
        medications={medications}
        logs={logs}
        onLogDose={handleLogDose}
      />

      <footer className="bg-white/80 backdrop-blur-md border-t-2 border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            MediTrack - Ensuring medication adherence and better health outcomes
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
