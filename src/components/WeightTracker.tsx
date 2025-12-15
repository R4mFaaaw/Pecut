import { useState } from 'react';
import { Weight, Plus, TrendingUp, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
  week: number;
}

export function WeightTracker() {
  const [entries, setEntries] = useState<WeightEntry[]>([
    { id: '1', weight: 58, date: '2024-11-01', week: 16 },
    { id: '2', weight: 59.5, date: '2024-11-15', week: 18 },
    { id: '3', weight: 61, date: '2024-12-01', week: 20 },
    { id: '4', weight: 62.5, date: '2024-12-15', week: 22 }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    weight: '',
    date: new Date().toISOString().split('T')[0],
    week: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: WeightEntry = {
      id: Date.now().toString(),
      weight: parseFloat(formData.weight),
      date: formData.date,
      week: parseInt(formData.week)
    };
    setEntries([...entries, newEntry].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    ));
    setFormData({ weight: '', date: new Date().toISOString().split('T')[0], week: '' });
    setShowForm(false);
  };

  const chartData = entries.map(entry => ({
    week: `Minggu ${entry.week}`,
    weight: entry.weight
  }));

  const latestWeight = entries.length > 0 ? entries[entries.length - 1].weight : 0;
  const initialWeight = entries.length > 0 ? entries[0].weight : 0;
  const totalGain = latestWeight - initialWeight;
  const averageGainPerWeek = entries.length > 1 
    ? totalGain / (entries[entries.length - 1].week - entries[0].week)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-800 mb-1">Pelacak Berat Badan</h2>
            <p className="text-sm text-gray-600">
              Pantau kenaikan berat badan selama kehamilan
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Berat</span>
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Catat Berat Badan</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Berat Badan (kg) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  placeholder="62.5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Minggu Kehamilan *
                </label>
                <input
                  type="number"
                  min="1"
                  max="42"
                  required
                  value={formData.week}
                  onChange={(e) => setFormData({ ...formData, week: e.target.value })}
                  placeholder="20"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
            </div>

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
                  setFormData({ weight: '', date: new Date().toISOString().split('T')[0], week: '' });
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Weight className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Berat Saat Ini</span>
          </div>
          <p className="text-2xl text-gray-800">{latestWeight.toFixed(1)} kg</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600">Total Naik</span>
          </div>
          <p className="text-2xl text-green-600">+{totalGain.toFixed(1)} kg</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">Rata-rata/Minggu</span>
          </div>
          <p className="text-2xl text-blue-600">+{averageGainPerWeek.toFixed(2)} kg</p>
        </div>
      </div>

      {/* Chart */}
      {entries.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Grafik Perkembangan Berat Badan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="week" 
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)} kg`, 'Berat']}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="url(#colorGradient)" 
                  strokeWidth={3}
                  dot={{ fill: '#ec4899', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Weight Gain Guidelines */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Panduan Kenaikan Berat Badan</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span>BMI Kurang (&lt;18.5)</span>
            <span className="font-medium text-gray-800">12.5-18 kg</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span>BMI Normal (18.5-24.9)</span>
            <span className="font-medium text-gray-800">11.5-16 kg</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
            <span>BMI Lebih (25-29.9)</span>
            <span className="font-medium text-gray-800">7-11.5 kg</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
            <span>BMI Obesitas (≥30)</span>
            <span className="font-medium text-gray-800">5-9 kg</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-4 italic">
          * Panduan ini bersifat umum. Konsultasikan dengan dokter untuk target yang sesuai dengan kondisi Anda.
        </p>
      </div>

      {/* History */}
      {entries.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Riwayat Pencatatan</h3>
          <div className="space-y-2">
            {[...entries].reverse().map((entry) => {
              const date = new Date(entry.date);
              const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Weight className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-gray-800">{entry.weight} kg</p>
                      <p className="text-xs text-gray-500">Minggu {entry.week}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-600">{formattedDate}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {entries.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Weight className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada catatan berat badan</p>
          <p className="text-sm text-gray-400 mt-2">
            Klik tombol "Catat Berat" untuk mulai mencatat
          </p>
        </div>
      )}
    </div>
  );
}
