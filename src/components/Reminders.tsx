import { useState } from "react";
import {
  Bell,
  Plus,
  Trash2,
  Clock,
  Calendar,
  Pill,
  Apple,
  Activity,
  Check,
  AlertCircle,
} from "lucide-react";

interface Reminder {
  id: string;
  title: string;
  description: string;
  type:
    | "medication"
    | "appointment"
    | "nutrition"
    | "exercise"
    | "general";
  time: string;
  days: string[];
  active: boolean;
}

export function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: "1",
      title: "Minum Vitamin Prenatal",
      description: "Asam folat + DHA",
      type: "medication",
      time: "08:00",
      days: [
        "senin",
        "selasa",
        "rabu",
        "kamis",
        "jumat",
        "sabtu",
        "minggu",
      ],
      active: true,
    },
    {
      id: "2",
      title: "Sarapan Pagi",
      description: "Jangan lupa sarapan bergizi",
      type: "nutrition",
      time: "07:00",
      days: [
        "senin",
        "selasa",
        "rabu",
        "kamis",
        "jumat",
        "sabtu",
        "minggu",
      ],
      active: true,
    },
    {
      id: "3",
      title: "Jalan Pagi",
      description: "Olahraga ringan 30 menit",
      type: "exercise",
      time: "06:30",
      days: ["senin", "rabu", "jumat"],
      active: true,
    },
    {
      id: "4",
      title: "Pemeriksaan Dokter",
      description: "RS Bunda Sehat - Dr. Sarah",
      type: "appointment",
      time: "10:00",
      days: ["jumat"],
      active: true,
    },
    {
      id: "5",
      title: "Minum Air Putih",
      description: "Target 2 liter per hari",
      type: "general",
      time: "10:00",
      days: [
        "senin",
        "selasa",
        "rabu",
        "kamis",
        "jumat",
        "sabtu",
        "minggu",
      ],
      active: true,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "general" as
      | "medication"
      | "appointment"
      | "nutrition"
      | "exercise"
      | "general",
    time: "08:00",
    days: [] as string[],
  });

  const daysOfWeek = [
    { id: "senin", label: "Sen" },
    { id: "selasa", label: "Sel" },
    { id: "rabu", label: "Rab" },
    { id: "kamis", label: "Kam" },
    { id: "jumat", label: "Jum" },
    { id: "sabtu", label: "Sab" },
    { id: "minggu", label: "Min" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReminder: Reminder = {
      id: Date.now().toString(),
      ...formData,
      active: true,
    };
    setReminders([...reminders, newReminder]);
    setFormData({
      title: "",
      description: "",
      type: "general",
      time: "08:00",
      days: [],
    });
    setShowForm(false);
  };

  const toggleReminder = (id: string) => {
    setReminders(
      reminders.map((r) =>
        r.id === id ? { ...r, active: !r.active } : r,
      ),
    );
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter((r) => r.id !== id));
  };

  const toggleDay = (day: string) => {
    if (formData.days.includes(day)) {
      setFormData({
        ...formData,
        days: formData.days.filter((d) => d !== day),
      });
    } else {
      setFormData({
        ...formData,
        days: [...formData.days, day],
      });
    }
  };

  const getReminderIcon = (type: string) => {
    switch (type) {
      case "medication":
        return <Pill className="w-5 h-5" />;
      case "appointment":
        return <Calendar className="w-5 h-5" />;
      case "nutrition":
        return <Apple className="w-5 h-5" />;
      case "exercise":
        return <Activity className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getReminderColor = (type: string) => {
    switch (type) {
      case "medication":
        return "bg-purple-100 text-purple-700";
      case "appointment":
        return "bg-blue-100 text-blue-700";
      case "nutrition":
        return "bg-green-100 text-green-700";
      case "exercise":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getReminderLabel = (type: string) => {
    switch (type) {
      case "medication":
        return "Obat";
      case "appointment":
        return "Janji";
      case "nutrition":
        return "Nutrisi";
      case "exercise":
        return "Olahraga";
      default:
        return "Umum";
    }
  };

  const activeReminders = reminders.filter((r) => r.active);
  const inactiveReminders = reminders.filter((r) => !r.active);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">
                Pengingat Otomatis
              </h2>
              <p className="text-sm text-gray-600">
                {activeReminders.length} pengingat aktif
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Pengingat</span>
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="mb-2">Tentang Notifikasi</h3>
            <p className="text-sm text-white/90 mb-2">
              Pengingat akan muncul pada waktu yang telah Anda
              tetapkan. Pastikan notifikasi browser diaktifkan
              untuk menerima pengingat.
            </p>
            <p className="text-xs text-white/80">
              Catatan: Ini adalah demo pengingat. Untuk
              notifikasi real-time yang persisten, diperlukan
              integrasi backend.
            </p>
          </div>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">
            Buat Pengingat Baru
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Judul Pengingat *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                placeholder="Contoh: Minum Vitamin"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Deskripsi
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                placeholder="Detail tambahan (opsional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Jenis Pengingat *
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  "medication",
                  "appointment",
                  "nutrition",
                  "exercise",
                  "general",
                ].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        type: type as any,
                      })
                    }
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.type === type
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={
                          getReminderColor(type) +
                          " p-2 rounded-lg"
                        }
                      >
                        {getReminderIcon(type)}
                      </div>
                      <span className="text-xs text-gray-700">
                        {getReminderLabel(type)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Waktu *
              </label>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      time: e.target.value,
                    })
                  }
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Hari-hari *
              </label>
              <div className="grid grid-cols-7 gap-2">
                {daysOfWeek.map((day) => (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => toggleDay(day.id)}
                    className={`py-3 px-2 rounded-lg border-2 transition-all ${
                      formData.days.includes(day.id)
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-gray-200 text-gray-600 hover:border-orange-300"
                    }`}
                  >
                    <span className="text-xs">{day.label}</span>
                  </button>
                ))}
              </div>
              {formData.days.length === 0 && (
                <p className="text-xs text-red-500 mt-1">
                  Pilih minimal 1 hari
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={formData.days.length === 0}
                className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Simpan Pengingat
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormData({
                    title: "",
                    description: "",
                    type: "general",
                    time: "08:00",
                    days: [],
                  });
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Active Reminders */}
      {activeReminders.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">
            Pengingat Aktif
          </h3>
          <div className="space-y-3">
            {activeReminders.map((reminder) => (
              <div
                key={reminder.id}
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 ${getReminderColor(reminder.type)} rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    {getReminderIcon(reminder.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-gray-800">
                          {reminder.title}
                        </h4>
                        {reminder.description && (
                          <p className="text-sm text-gray-600">
                            {reminder.description}
                          </p>
                        )}
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded ${getReminderColor(reminder.type)}`}
                      >
                        {getReminderLabel(reminder.type)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{reminder.time}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {reminder.days.map((day) => {
                          const dayInfo = daysOfWeek.find(
                            (d) => d.id === day,
                          );
                          return (
                            <span
                              key={day}
                              className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded"
                            >
                              {dayInfo?.label}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() =>
                        toggleReminder(reminder.id)
                      }
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Nonaktifkan"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        deleteReminder(reminder.id)
                      }
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inactive Reminders */}
      {inactiveReminders.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">
            Pengingat Nonaktif
          </h3>
          <div className="space-y-3">
            {inactiveReminders.map((reminder) => (
              <div
                key={reminder.id}
                className="p-4 bg-gray-50 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 ${getReminderColor(reminder.type)} rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    {getReminderIcon(reminder.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-800 line-through">
                      {reminder.title}
                    </h4>
                    {reminder.description && (
                      <p className="text-sm text-gray-600 line-through">
                        {reminder.description}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        toggleReminder(reminder.id)
                      }
                      className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                    >
                      Aktifkan
                    </button>
                    <button
                      onClick={() =>
                        deleteReminder(reminder.id)
                      }
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {reminders.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada pengingat</p>
          <p className="text-sm text-gray-400 mt-2">
            Klik "Tambah Pengingat" untuk membuat pengingat baru
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Pengingat Cepat</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => {
              setFormData({
                title: "Minum Vitamin",
                description: "Asam folat + Zat besi",
                type: "medication",
                time: "08:00",
                days: [
                  "senin",
                  "selasa",
                  "rabu",
                  "kamis",
                  "jumat",
                  "sabtu",
                  "minggu",
                ],
              });
              setShowForm(true);
            }}
            className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <Pill className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">
              Vitamin Harian
            </p>
          </button>

          <button
            onClick={() => {
              setFormData({
                title: "Jalan Pagi",
                description: "Olahraga ringan 30 menit",
                type: "exercise",
                time: "06:30",
                days: ["senin", "rabu", "jumat"],
              });
              setShowForm(true);
            }}
            className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
          >
            <Activity className="w-6 h-6 text-orange-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">Olahraga</p>
          </button>

          <button
            onClick={() => {
              setFormData({
                title: "Minum Air Putih",
                description: "Target 2 liter/hari",
                type: "general",
                time: "10:00",
                days: [
                  "senin",
                  "selasa",
                  "rabu",
                  "kamis",
                  "jumat",
                  "sabtu",
                  "minggu",
                ],
              });
              setShowForm(true);
            }}
            className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Apple className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">Hidrasi</p>
          </button>

          <button
            onClick={() => {
              setFormData({
                title: "Pemeriksaan Dokter",
                description: "Kontrol rutin",
                type: "appointment",
                time: "10:00",
                days: [],
              });
              setShowForm(true);
            }}
            className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <Calendar className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-700">
              Janji Dokter
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}