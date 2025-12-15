import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { AppointmentTracker } from './components/AppointmentTracker';
import { WeightTracker } from './components/WeightTracker';
import { NutritionGuide } from './components/NutritionGuide';
import { ContractionTimer } from './components/ContractionTimer';
import { FoodDiary } from './components/FoodDiary';
import { ChildDevelopment } from './components/ChildDevelopment';
import { PersonalizedNutrition } from './components/PersonalizedNutrition';
import { HealthcareIntegration } from './components/HealthcareIntegration';
import { ReportsAnalytics } from './components/ReportsAnalytics';
import { Reminders } from './components/Reminders';
import { Baby, Calendar, Weight, Apple, Timer, Home, BookOpen, Activity, Sparkles, Stethoscope, BarChart3, Bell } from 'lucide-react';

type Tab = 'dashboard' | 'appointments' | 'weight' | 'nutrition' | 'contraction' | 'fooddiary' | 'childdevelopment' | 'personalized' | 'healthcare' | 'reports' | 'reminders';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center">
                <Baby className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-pink-600">Sehat Bersama Ibu</h1>
                <p className="text-gray-600 text-sm">Aplikasi Kesehatan Ibu & Anak</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('reminders')}
              className="relative p-3 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-white rounded-2xl shadow-lg p-2 mb-6 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            <NavButton
              active={activeTab === 'dashboard'}
              onClick={() => setActiveTab('dashboard')}
              icon={<Home className="w-5 h-5" />}
              label="Beranda"
            />
            <NavButton
              active={activeTab === 'fooddiary'}
              onClick={() => setActiveTab('fooddiary')}
              icon={<BookOpen className="w-5 h-5" />}
              label="Catatan Gizi"
            />
            <NavButton
              active={activeTab === 'childdevelopment'}
              onClick={() => setActiveTab('childdevelopment')}
              icon={<Activity className="w-5 h-5" />}
              label="Tumbuh Kembang"
            />
            <NavButton
              active={activeTab === 'personalized'}
              onClick={() => setActiveTab('personalized')}
              icon={<Sparkles className="w-5 h-5" />}
              label="Rekomendasi"
            />
            <NavButton
              active={activeTab === 'healthcare'}
              onClick={() => setActiveTab('healthcare')}
              icon={<Stethoscope className="w-5 h-5" />}
              label="Konsultasi"
            />
            <NavButton
              active={activeTab === 'reports'}
              onClick={() => setActiveTab('reports')}
              icon={<BarChart3 className="w-5 h-5" />}
              label="Laporan"
            />
            <NavButton
              active={activeTab === 'appointments'}
              onClick={() => setActiveTab('appointments')}
              icon={<Calendar className="w-5 h-5" />}
              label="Janji"
            />
            <NavButton
              active={activeTab === 'weight'}
              onClick={() => setActiveTab('weight')}
              icon={<Weight className="w-5 h-5" />}
              label="Berat"
            />
            <NavButton
              active={activeTab === 'nutrition'}
              onClick={() => setActiveTab('nutrition')}
              icon={<Apple className="w-5 h-5" />}
              label="Nutrisi"
            />
            <NavButton
              active={activeTab === 'contraction'}
              onClick={() => setActiveTab('contraction')}
              icon={<Timer className="w-5 h-5" />}
              label="Kontraksi"
            />
          </div>
        </nav>

        {/* Content */}
        <div className="min-h-[500px]">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'fooddiary' && <FoodDiary />}
          {activeTab === 'childdevelopment' && <ChildDevelopment />}
          {activeTab === 'personalized' && <PersonalizedNutrition />}
          {activeTab === 'healthcare' && <HealthcareIntegration />}
          {activeTab === 'reports' && <ReportsAnalytics />}
          {activeTab === 'reminders' && <Reminders />}
          {activeTab === 'appointments' && <AppointmentTracker />}
          {activeTab === 'weight' && <WeightTracker />}
          {activeTab === 'nutrition' && <NutritionGuide />}
          {activeTab === 'contraction' && <ContractionTimer />}
        </div>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all min-w-[80px] ${
        active
          ? 'bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="text-xs whitespace-nowrap">{label}</span>
    </button>
  );
}