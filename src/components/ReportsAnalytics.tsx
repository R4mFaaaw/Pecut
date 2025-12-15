import { useState } from 'react';
import { BarChart3, TrendingUp, Download, Calendar, FileText, PieChart } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function ReportsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'trimester'>('month');

  // Mock data for charts
  const weightData = [
    { week: 'Minggu 12', weight: 58 },
    { week: 'Minggu 14', weight: 59 },
    { week: 'Minggu 16', weight: 60 },
    { week: 'Minggu 18', weight: 60.5 },
    { week: 'Minggu 20', weight: 61.5 },
    { week: 'Minggu 22', weight: 62.5 }
  ];

  const nutritionData = [
    { day: 'Sen', calories: 2100, protein: 68, carbs: 170, fat: 65 },
    { day: 'Sel', calories: 2300, protein: 75, carbs: 180, fat: 70 },
    { day: 'Rab', calories: 2050, protein: 65, carbs: 165, fat: 62 },
    { day: 'Kam', calories: 2250, protein: 72, carbs: 175, fat: 68 },
    { day: 'Jum', calories: 2200, protein: 70, carbs: 172, fat: 67 },
    { day: 'Sab', calories: 2400, protein: 78, carbs: 185, fat: 72 },
    { day: 'Min', calories: 2150, protein: 69, carbs: 168, fat: 64 }
  ];

  const activityData = [
    { name: 'Pemeriksaan Rutin', value: 8 },
    { name: 'USG', value: 3 },
    { name: 'Lab', value: 4 },
    { name: 'Konsultasi', value: 5 }
  ];

  const COLORS = ['#f97316', '#8b5cf6', '#3b82f6', '#10b981'];

  const milestoneProgress = {
    achieved: 12,
    pending: 8,
    total: 20
  };

  const healthMetrics = [
    { metric: 'Berat Badan', current: '62.5 kg', target: '65-70 kg', status: 'normal' },
    { metric: 'Tekanan Darah', current: '120/80', target: '< 140/90', status: 'normal' },
    { metric: 'Hemoglobin', current: '12.5 g/dL', target: '> 11 g/dL', status: 'normal' },
    { metric: 'Gula Darah', current: '85 mg/dL', target: '< 95 mg/dL', status: 'normal' }
  ];

  const generatePDFReport = () => {
    alert('Laporan PDF sedang diunduh...\n\nFitur ini akan menghasilkan laporan lengkap meliputi:\n• Perkembangan berat badan\n• Riwayat nutrisi\n• Catatan medis\n• Milestone perkembangan anak\n• Rekomendasi kesehatan');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Laporan & Analitik</h2>
              <p className="text-sm text-gray-600">
                Dashboard real-time kesehatan ibu dan anak
              </p>
            </div>
          </div>
          <button
            onClick={generatePDFReport}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-400 to-purple-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan</span>
          </button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="bg-white rounded-2xl shadow-lg p-4">
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              selectedPeriod === 'week'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Minggu Ini
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              selectedPeriod === 'month'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Bulan Ini
          </button>
          <button
            onClick={() => setSelectedPeriod('trimester')}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              selectedPeriod === 'trimester'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Trimester
          </button>
        </div>
      </div>

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-gray-600">Kenaikan BB</span>
          </div>
          <p className="text-2xl text-gray-800">+4.5 kg</p>
          <p className="text-xs text-green-600 mt-1">↑ Normal</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-gray-600">Kunjungan</span>
          </div>
          <p className="text-2xl text-gray-800">8 kali</p>
          <p className="text-xs text-gray-500 mt-1">Bulan ini</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-gray-600">Catatan Gizi</span>
          </div>
          <p className="text-2xl text-gray-800">28 hari</p>
          <p className="text-xs text-gray-500 mt-1">Tercatat</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-green-600" />
            <span className="text-sm text-gray-600">Milestone</span>
          </div>
          <p className="text-2xl text-gray-800">{milestoneProgress.achieved}/{milestoneProgress.total}</p>
          <p className="text-xs text-green-600 mt-1">Tercapai</p>
        </div>
      </div>

      {/* Weight Progress Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Grafik Perkembangan Berat Badan</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" domain={['dataMin - 2', 'dataMax + 2']} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => [`${value} kg`, 'Berat']}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: '#8b5cf6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Nutrition Analysis */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Analisis Nutrisi Mingguan</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={nutritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="calories" fill="#f97316" name="Kalori" />
              <Bar dataKey="protein" fill="#8b5cf6" name="Protein (g)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Distribution */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Distribusi Aktivitas Kesehatan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health Metrics Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Metrik Kesehatan Terkini</h3>
          <div className="space-y-3">
            {healthMetrics.map((metric, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{metric.metric}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      metric.status === 'normal'
                        ? 'bg-green-100 text-green-700'
                        : metric.status === 'warning'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {metric.status === 'normal' ? 'Normal' : 'Perhatian'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>Saat ini: <strong>{metric.current}</strong></span>
                  <span>Target: {metric.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Ringkasan Mingguan</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm text-gray-700 mb-2">Pencapaian Minggu Ini</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>✓ Konsultasi dengan dokter kandungan</li>
              <li>✓ USG trimester 2</li>
              <li>✓ 7 hari catatan gizi lengkap</li>
              <li>✓ Berat badan ideal tercapai</li>
            </ul>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="text-sm text-gray-700 mb-2">Rekomendasi</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• Tingkatkan asupan zat besi</li>
              <li>• Lanjutkan olahraga ringan</li>
              <li>• Jadwalkan USG berikutnya</li>
              <li>• Konsumsi suplemen DHA</li>
            </ul>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="text-sm text-gray-700 mb-2">Target Minggu Depan</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>□ Pemeriksaan lab rutin</li>
              <li>□ Senam hamil 3x seminggu</li>
              <li>□ Catat gizi harian</li>
              <li>□ Baca buku parenting</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Ekspor Data</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={generatePDFReport}
            className="flex flex-col items-center gap-2 p-4 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            <FileText className="w-6 h-6 text-red-600" />
            <span className="text-sm text-gray-700">PDF Lengkap</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
            <FileText className="w-6 h-6 text-green-600" />
            <span className="text-sm text-gray-700">Excel Data</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            <span className="text-sm text-gray-700">Grafik PNG</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
            <Download className="w-6 h-6 text-purple-600" />
            <span className="text-sm text-gray-700">Semua Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
