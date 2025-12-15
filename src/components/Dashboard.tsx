import { useState } from 'react';
import { Baby, Heart, Calendar, Info, Pencil } from 'lucide-react';

export function Dashboard() {
  const [pregnancyWeek, setPregnancyWeek] = useState(20);
  const [isEditing, setIsEditing] = useState(false);
  const [tempWeek, setTempWeek] = useState(pregnancyWeek);

  const trimester = pregnancyWeek <= 13 ? 1 : pregnancyWeek <= 26 ? 2 : 3;
  const daysLeft = (40 - pregnancyWeek) * 7;

  const babyDevelopment = getBabyDevelopment(pregnancyWeek);
  const healthTips = getHealthTips(trimester);

  const handleSave = () => {
    if (tempWeek >= 1 && tempWeek <= 42) {
      setPregnancyWeek(tempWeek);
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pregnancy Progress */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center">
              <Baby className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Minggu Kehamilan</h2>
              <p className="text-sm text-gray-600">Trimester {trimester}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Pencil className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Minggu Kehamilan Saat Ini
              </label>
              <input
                type="number"
                min="1"
                max="42"
                value={tempWeek}
                onChange={(e) => setTempWeek(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-pink-400 to-purple-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                Simpan
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setTempWeek(pregnancyWeek);
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center mb-4">
              <div className="text-5xl mb-2 text-pink-600">{pregnancyWeek}</div>
              <p className="text-gray-600">Minggu</p>
            </div>

            <div className="bg-gray-100 rounded-full h-4 mb-2">
              <div
                className="bg-gradient-to-r from-pink-400 to-purple-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${(pregnancyWeek / 40) * 100}%` }}
              />
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>{pregnancyWeek} dari 40 minggu</span>
              <span>{daysLeft} hari lagi</span>
            </div>
          </>
        )}
      </div>

      {/* Baby Development */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Info className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-gray-800">Perkembangan Bayi</h2>
        </div>
        <div className="space-y-3">
          <p className="text-gray-700">{babyDevelopment.size}</p>
          <p className="text-gray-600 text-sm">{babyDevelopment.development}</p>
        </div>
      </div>

      {/* Health Tips */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-gray-800">Tips Kesehatan</h2>
        </div>
        <ul className="space-y-3">
          {healthTips.map((tip, index) => (
            <li key={index} className="flex gap-3">
              <span className="text-pink-500 flex-shrink-0">•</span>
              <span className="text-gray-700 text-sm">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-gray-600">Perkiraan Lahir</span>
          </div>
          <p className="text-gray-800">
            {getEstimatedDueDate(pregnancyWeek)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Baby className="w-4 h-4 text-pink-500" />
            <span className="text-sm text-gray-600">Trimester</span>
          </div>
          <p className="text-gray-800">Trimester {trimester}</p>
        </div>
      </div>
    </div>
  );
}

function getBabyDevelopment(week: number) {
  if (week <= 4) {
    return {
      size: 'Ukuran bayi: Sebesar biji poppy (~2mm)',
      development: 'Embrio mulai berkembang. Sel-sel berkembang menjadi berbagai organ tubuh.'
    };
  } else if (week <= 8) {
    return {
      size: 'Ukuran bayi: Sebesar kacang merah (~1.6cm)',
      development: 'Jantung mulai berdetak. Tangan dan kaki mulai terbentuk.'
    };
  } else if (week <= 13) {
    return {
      size: 'Ukuran bayi: Sebesar buah lemon (~7.4cm)',
      development: 'Sidik jari mulai terbentuk. Bayi mulai bergerak meski belum terasa.'
    };
  } else if (week <= 17) {
    return {
      size: 'Ukuran bayi: Sebesar buah pir (~13cm)',
      development: 'Bayi bisa mendengar suara dari luar. Tulang mulai mengeras.'
    };
  } else if (week <= 22) {
    return {
      size: 'Ukuran bayi: Sebesar pisang (~27cm)',
      development: 'Gerakannya semakin terasa. Mata dan telinga di posisi yang tepat.'
    };
  } else if (week <= 27) {
    return {
      size: 'Ukuran bayi: Sebesar kembang kol (~36cm)',
      development: 'Bayi bisa membuka dan menutup mata. Paru-paru terus berkembang.'
    };
  } else if (week <= 32) {
    return {
      size: 'Ukuran bayi: Sebesar kelapa (~42cm)',
      development: 'Lapisan lemak bertambah. Bayi berlatih bernapas.'
    };
  } else if (week <= 36) {
    return {
      size: 'Ukuran bayi: Sebesar nanas (~47cm)',
      development: 'Posisi bayi turun ke panggul. Organ sudah matang.'
    };
  } else {
    return {
      size: 'Ukuran bayi: Sebesar semangka (~50cm)',
      development: 'Bayi siap dilahirkan. Terus bertambah berat untuk persediaan energi.'
    };
  }
}

function getHealthTips(trimester: number) {
  if (trimester === 1) {
    return [
      'Konsumsi asam folat 400-800 mcg per hari untuk mencegah cacat tabung saraf',
      'Makan dalam porsi kecil tapi sering untuk mengurangi mual',
      'Istirahat yang cukup, tidur 7-9 jam per malam',
      'Hindari makanan mentah, daging setengah matang, dan produk susu yang tidak dipasteurisasi',
      'Minum air putih minimal 8 gelas per hari'
    ];
  } else if (trimester === 2) {
    return [
      'Lanjutkan konsumsi vitamin prenatal setiap hari',
      'Olahraga ringan seperti jalan kaki atau yoga ibu hamil 30 menit sehari',
      'Perhatikan postur tubuh untuk mencegah sakit punggung',
      'Konsumsi makanan tinggi zat besi untuk mencegah anemia',
      'Lakukan pemeriksaan USG sesuai jadwal dokter'
    ];
  } else {
    return [
      'Tidur dengan posisi miring ke kiri untuk sirkulasi darah optimal',
      'Lakukan senam kegel untuk memperkuat otot panggul',
      'Siapkan tas persalinan mulai minggu ke-36',
      'Pelajari tanda-tanda persalinan dan kapan harus ke rumah sakit',
      'Istirahat lebih banyak dan kurangi aktivitas berat'
    ];
  }
}

function getEstimatedDueDate(currentWeek: number) {
  const weeksRemaining = 40 - currentWeek;
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + (weeksRemaining * 7));
  
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  
  return `${dueDate.getDate()} ${months[dueDate.getMonth()]} ${dueDate.getFullYear()}`;
}
