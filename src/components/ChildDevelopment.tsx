import { useState } from 'react';
import { Activity, Baby, Ruler, Weight, Brain, Heart, Eye, Ear, Plus, Edit2 } from 'lucide-react';

interface Milestone {
  id: string;
  ageMonths: number;
  category: 'motor' | 'cognitive' | 'social' | 'language';
  description: string;
  achieved: boolean;
  achievedDate?: string;
}

interface ChildInfo {
  name: string;
  birthDate: string;
  gender: 'male' | 'female';
  birthWeight: number;
  birthHeight: number;
}

export function ChildDevelopment() {
  const [childInfo, setChildInfo] = useState<ChildInfo>({
    name: '',
    birthDate: '',
    gender: 'female',
    birthWeight: 0,
    birthHeight: 0
  });

  const [hasChild, setHasChild] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  const [growthData, setGrowthData] = useState([
    { month: 0, weight: 3.2, height: 50 },
    { month: 1, weight: 4.2, height: 54 },
    { month: 2, weight: 5.1, height: 58 },
    { month: 3, weight: 5.9, height: 61 }
  ]);

  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: '1',
      ageMonths: 1,
      category: 'motor',
      description: 'Mengangkat kepala sebentar saat tengkurap',
      achieved: true,
      achievedDate: '2024-11-15'
    },
    {
      id: '2',
      ageMonths: 2,
      category: 'social',
      description: 'Tersenyum saat diajak bicara',
      achieved: true,
      achievedDate: '2024-12-05'
    },
    {
      id: '3',
      ageMonths: 3,
      category: 'motor',
      description: 'Mengangkat kepala 45 derajat saat tengkurap',
      achieved: false
    },
    {
      id: '4',
      ageMonths: 3,
      category: 'cognitive',
      description: 'Mengikuti objek dengan mata',
      achieved: false
    },
    {
      id: '5',
      ageMonths: 4,
      category: 'language',
      description: 'Mengeluarkan suara ocehan',
      achieved: false
    }
  ]);

  const toggleMilestone = (id: string) => {
    setMilestones(milestones.map(m => 
      m.id === id 
        ? { ...m, achieved: !m.achieved, achievedDate: !m.achieved ? new Date().toISOString().split('T')[0] : undefined }
        : m
    ));
  };

  const calculateAge = () => {
    if (!childInfo.birthDate) return { months: 0, days: 0 };
    const birth = new Date(childInfo.birthDate);
    const today = new Date();
    const diffTime = today.getTime() - birth.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const days = diffDays % 30;
    return { months, days };
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'motor':
        return <Activity className="w-4 h-4" />;
      case 'cognitive':
        return <Brain className="w-4 h-4" />;
      case 'social':
        return <Heart className="w-4 h-4" />;
      case 'language':
        return <Ear className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'motor':
        return 'Motorik';
      case 'cognitive':
        return 'Kognitif';
      case 'social':
        return 'Sosial';
      case 'language':
        return 'Bahasa';
      default:
        return category;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'motor':
        return 'bg-blue-100 text-blue-700';
      case 'cognitive':
        return 'bg-purple-100 text-purple-700';
      case 'social':
        return 'bg-pink-100 text-pink-700';
      case 'language':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const age = calculateAge();
  const latestGrowth = growthData[growthData.length - 1];
  const achievedCount = milestones.filter(m => m.achieved).length;
  const progressPercentage = (achievedCount / milestones.length) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Pemantauan Tumbuh Kembang</h2>
              <p className="text-sm text-gray-600">
                Pantau pertumbuhan dan perkembangan anak
              </p>
            </div>
          </div>
          {hasChild && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              <span>Edit Info</span>
            </button>
          )}
        </div>
      </div>

      {/* Child Info Form */}
      {(!hasChild || showForm) && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">
            {hasChild ? 'Edit Informasi Anak' : 'Informasi Anak'}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setHasChild(true);
              setShowForm(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Nama Anak *
              </label>
              <input
                type="text"
                required
                value={childInfo.name}
                onChange={(e) => setChildInfo({ ...childInfo, name: e.target.value })}
                placeholder="Nama lengkap anak"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Tanggal Lahir *
                </label>
                <input
                  type="date"
                  required
                  value={childInfo.birthDate}
                  onChange={(e) => setChildInfo({ ...childInfo, birthDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Jenis Kelamin *
                </label>
                <select
                  value={childInfo.gender}
                  onChange={(e) => setChildInfo({ ...childInfo, gender: e.target.value as 'male' | 'female' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="female">Perempuan</option>
                  <option value="male">Laki-laki</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Berat Lahir (kg) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={childInfo.birthWeight || ''}
                  onChange={(e) => setChildInfo({ ...childInfo, birthWeight: parseFloat(e.target.value) })}
                  placeholder="3.2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Panjang Lahir (cm) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={childInfo.birthHeight || ''}
                  onChange={(e) => setChildInfo({ ...childInfo, birthHeight: parseFloat(e.target.value) })}
                  placeholder="50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-400 to-cyan-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                {hasChild ? 'Update' : 'Simpan'}
              </button>
              {hasChild && (
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {hasChild && !showForm && (
        <>
          {/* Child Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Baby className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-gray-800">{childInfo.name}</h3>
                <p className="text-sm text-gray-600">
                  Usia: {age.months} bulan {age.days} hari
                </p>
                <p className="text-xs text-gray-500">
                  {childInfo.gender === 'female' ? 'Perempuan' : 'Laki-laki'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Weight className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-600">Berat Badan</span>
                </div>
                <p className="text-xl text-gray-800">{latestGrowth.weight} kg</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Ruler className="w-4 h-4 text-purple-600" />
                  <span className="text-sm text-gray-600">Tinggi Badan</span>
                </div>
                <p className="text-xl text-gray-800">{latestGrowth.height} cm</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Milestone</span>
                </div>
                <p className="text-xl text-gray-800">{achievedCount}/{milestones.length}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-orange-600" />
                  <span className="text-sm text-gray-600">Progress</span>
                </div>
                <p className="text-xl text-gray-800">{progressPercentage.toFixed(0)}%</p>
              </div>
            </div>
          </div>

          {/* Growth Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Grafik Pertumbuhan</h3>
            <div className="space-y-4">
              {growthData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-20 text-sm text-gray-600">
                    Bulan {data.month}
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Weight className="w-4 h-4 text-blue-600" />
                      <div className="flex-1 bg-gray-100 rounded-full h-6 flex items-center px-3">
                        <span className="text-sm text-gray-800">{data.weight} kg</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-purple-600" />
                      <div className="flex-1 bg-gray-100 rounded-full h-6 flex items-center px-3">
                        <span className="text-sm text-gray-800">{data.height} cm</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Developmental Milestones */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Tahap Perkembangan (Milestone)</h3>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress Keseluruhan</span>
                <span className="text-sm text-gray-800">{achievedCount} dari {milestones.length} tercapai</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              {milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    milestone.achieved
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleMilestone(milestone.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors mt-1 ${
                        milestone.achieved
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {milestone.achieved && (
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">Usia {milestone.ageMonths} bulan</span>
                        <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${getCategoryColor(milestone.category)}`}>
                          {getCategoryIcon(milestone.category)}
                          {getCategoryLabel(milestone.category)}
                        </span>
                      </div>
                      <p className={`text-sm ${milestone.achieved ? 'text-gray-800' : 'text-gray-700'}`}>
                        {milestone.description}
                      </p>
                      {milestone.achieved && milestone.achievedDate && (
                        <p className="text-xs text-green-600 mt-1">
                          Tercapai pada {new Date(milestone.achievedDate).toLocaleDateString('id-ID', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Tips Stimulasi Anak</h3>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Eye className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-800 mb-1">Stimulasi Visual</p>
                    <p className="text-xs text-gray-600">
                      Ajak bayi melihat mainan berwarna cerah, gerakkan perlahan agar mata mengikuti
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Ear className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-800 mb-1">Stimulasi Pendengaran</p>
                    <p className="text-xs text-gray-600">
                      Ajak bicara dengan nada lembut, nyanyikan lagu, perdengarkan musik
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Activity className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-800 mb-1">Stimulasi Motorik</p>
                    <p className="text-xs text-gray-600">
                      Biarkan bayi tengkurap (tummy time), bantu mengangkat kepala, gerakkan tangan dan kaki
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
