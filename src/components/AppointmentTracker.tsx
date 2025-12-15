import { useState } from 'react';
import { Calendar, Clock, MapPin, Plus, Trash2, Check } from 'lucide-react';

interface Appointment {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  notes: string;
  completed: boolean;
}

export function AppointmentTracker() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      title: 'Pemeriksaan Rutin Trimester 2',
      date: '2024-12-20',
      time: '10:00',
      location: 'RS Bunda Sehat, Lantai 3',
      notes: 'Bawa hasil lab',
      completed: false
    },
    {
      id: '2',
      title: 'USG 4D',
      date: '2025-01-10',
      time: '14:00',
      location: 'Klinik Ibu & Anak',
      notes: '',
      completed: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      ...formData,
      completed: false
    };
    setAppointments([...appointments, newAppointment]);
    setFormData({ title: '', date: '', time: '', location: '', notes: '' });
    setShowForm(false);
  };

  const toggleComplete = (id: string) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, completed: !apt.completed } : apt
    ));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(a.date + ' ' + a.time);
    const dateB = new Date(b.date + ' ' + b.time);
    return dateA.getTime() - dateB.getTime();
  });

  const upcomingAppointments = sortedAppointments.filter(apt => !apt.completed);
  const completedAppointments = sortedAppointments.filter(apt => apt.completed);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-800 mb-1">Jadwal Pemeriksaan</h2>
            <p className="text-sm text-gray-600">
              {upcomingAppointments.length} janji temu mendatang
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Janji</span>
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Tambah Janji Baru</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Jenis Pemeriksaan *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Contoh: Pemeriksaan Rutin"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Tanggal *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Waktu *
                </label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Lokasi *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Contoh: RS Bunda Sehat, Lantai 3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Catatan
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Catatan tambahan (opsional)"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-pink-400 to-purple-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ title: '', date: '', time: '', location: '', notes: '' });
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-gray-700">Jadwal Mendatang</h3>
          {upcomingAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onToggle={toggleComplete}
              onDelete={deleteAppointment}
            />
          ))}
        </div>
      )}

      {/* Completed Appointments */}
      {completedAppointments.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-gray-700">Riwayat</h3>
          {completedAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onToggle={toggleComplete}
              onDelete={deleteAppointment}
            />
          ))}
        </div>
      )}

      {appointments.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada jadwal pemeriksaan</p>
          <p className="text-sm text-gray-400 mt-2">
            Klik tombol "Tambah Janji" untuk membuat jadwal baru
          </p>
        </div>
      )}
    </div>
  );
}

function AppointmentCard({
  appointment,
  onToggle,
  onDelete
}: {
  appointment: Appointment;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-4 transition-all ${
        appointment.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggle(appointment.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            appointment.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-pink-400'
          }`}
        >
          {appointment.completed && <Check className="w-4 h-4 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <h4
            className={`text-gray-800 mb-2 ${
              appointment.completed ? 'line-through' : ''
            }`}
          >
            {appointment.title}
          </h4>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 flex-shrink-0" />
              <span>{formatDate(appointment.date)}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4 flex-shrink-0" />
              <span>{appointment.time}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>{appointment.location}</span>
            </div>

            {appointment.notes && (
              <p className="text-sm text-gray-500 mt-2 italic">
                {appointment.notes}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(appointment.id)}
          className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
