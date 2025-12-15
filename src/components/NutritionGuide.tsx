import { useState } from 'react';
import { Apple, Droplet, Pill, AlertCircle, CheckCircle } from 'lucide-react';

export function NutritionGuide() {
  const [selectedCategory, setSelectedCategory] = useState<'recommended' | 'avoid'>('recommended');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
            <Apple className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-800">Panduan Nutrisi</h2>
            <p className="text-sm text-gray-600">
              Panduan makanan dan gizi untuk ibu hamil
            </p>
          </div>
        </div>

        {/* Category Toggle */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedCategory('recommended')}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              selectedCategory === 'recommended'
                ? 'bg-white text-green-600 shadow-md'
                : 'text-gray-600'
            }`}
          >
            Direkomendasikan
          </button>
          <button
            onClick={() => setSelectedCategory('avoid')}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              selectedCategory === 'avoid'
                ? 'bg-white text-red-600 shadow-md'
                : 'text-gray-600'
            }`}
          >
            Harus Dihindari
          </button>
        </div>
      </div>

      {/* Daily Nutrition Needs */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Kebutuhan Nutrisi Harian</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Droplet className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">Air</span>
            </div>
            <p className="text-gray-800">8-10 gelas</p>
            <p className="text-xs text-gray-500 mt-1">~2-2.5 liter/hari</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Apple className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-gray-600">Kalori</span>
            </div>
            <p className="text-gray-800">+300-500 kkal</p>
            <p className="text-xs text-gray-500 mt-1">dari kebutuhan normal</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Pill className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-gray-600">Protein</span>
            </div>
            <p className="text-gray-800">71 gram</p>
            <p className="text-xs text-gray-500 mt-1">per hari</p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Pill className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">Asam Folat</span>
            </div>
            <p className="text-gray-800">600 mcg</p>
            <p className="text-xs text-gray-500 mt-1">per hari</p>
          </div>
        </div>
      </div>

      {/* Recommended Foods */}
      {selectedCategory === 'recommended' && (
        <div className="space-y-4">
          <FoodCategoryCard
            title="Protein"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            bgColor="bg-green-50"
            foods={[
              { name: 'Daging ayam tanpa kulit', benefit: 'Protein tinggi, rendah lemak' },
              { name: 'Ikan salmon', benefit: 'Omega-3 untuk perkembangan otak bayi' },
              { name: 'Telur', benefit: 'Protein lengkap dan kolin' },
              { name: 'Kacang-kacangan', benefit: 'Protein nabati dan serat' },
              { name: 'Tahu dan tempe', benefit: 'Protein nabati dan zat besi' }
            ]}
          />

          <FoodCategoryCard
            title="Sayuran & Buah"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            bgColor="bg-green-50"
            foods={[
              { name: 'Bayam dan brokoli', benefit: 'Asam folat dan zat besi' },
              { name: 'Wortel', benefit: 'Vitamin A untuk penglihatan' },
              { name: 'Jeruk dan strawberry', benefit: 'Vitamin C dan antioksidan' },
              { name: 'Pisang', benefit: 'Kalium dan energi' },
              { name: 'Alpukat', benefit: 'Lemak sehat dan asam folat' }
            ]}
          />

          <FoodCategoryCard
            title="Karbohidrat"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            bgColor="bg-green-50"
            foods={[
              { name: 'Nasi merah', benefit: 'Serat dan energi bertahap' },
              { name: 'Roti gandum', benefit: 'Serat dan vitamin B' },
              { name: 'Oatmeal', benefit: 'Serat dan zat besi' },
              { name: 'Ubi jalar', benefit: 'Beta-karoten dan serat' }
            ]}
          />

          <FoodCategoryCard
            title="Produk Susu"
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            bgColor="bg-green-50"
            foods={[
              { name: 'Susu pasteurisasi', benefit: 'Kalsium dan vitamin D' },
              { name: 'Yogurt', benefit: 'Probiotik dan kalsium' },
              { name: 'Keju pasteurisasi', benefit: 'Kalsium dan protein' }
            ]}
          />
        </div>
      )}

      {/* Foods to Avoid */}
      {selectedCategory === 'avoid' && (
        <div className="space-y-4">
          <FoodCategoryCard
            title="Makanan Mentah atau Setengah Matang"
            icon={<AlertCircle className="w-5 h-5 text-red-600" />}
            bgColor="bg-red-50"
            foods={[
              { name: 'Sushi dengan ikan mentah', benefit: 'Risiko bakteri dan parasit' },
              { name: 'Daging setengah matang', benefit: 'Risiko toksoplasmosis' },
              { name: 'Telur setengah matang', benefit: 'Risiko salmonella' },
              { name: 'Kerang mentah', benefit: 'Risiko keracunan makanan' }
            ]}
          />

          <FoodCategoryCard
            title="Produk Susu Tidak Dipasteurisasi"
            icon={<AlertCircle className="w-5 h-5 text-red-600" />}
            bgColor="bg-red-50"
            foods={[
              { name: 'Susu segar tidak pasteurisasi', benefit: 'Risiko listeria' },
              { name: 'Keju lunak (brie, camembert)', benefit: 'Risiko listeria' },
              { name: 'Keju blue cheese', benefit: 'Risiko bakteri' }
            ]}
          />

          <FoodCategoryCard
            title="Ikan dengan Merkuri Tinggi"
            icon={<AlertCircle className="w-5 h-5 text-red-600" />}
            bgColor="bg-red-50"
            foods={[
              { name: 'Ikan hiu', benefit: 'Merkuri tinggi berbahaya untuk otak bayi' },
              { name: 'Ikan todak', benefit: 'Merkuri tinggi' },
              { name: 'Ikan king mackerel', benefit: 'Merkuri tinggi' },
              { name: 'Tuna besar (batasi)', benefit: 'Merkuri sedang, batasi 2x/minggu' }
            ]}
          />

          <FoodCategoryCard
            title="Makanan & Minuman Lain"
            icon={<AlertCircle className="w-5 h-5 text-red-600" />}
            bgColor="bg-red-50"
            foods={[
              { name: 'Alkohol', benefit: 'Risiko cacat lahir dan masalah perkembangan' },
              { name: 'Kafein berlebihan', benefit: 'Batasi max 200mg/hari (~2 cangkir kopi)' },
              { name: 'Makanan tinggi gula', benefit: 'Risiko diabetes gestasional' },
              { name: 'Hati dan produk hati', benefit: 'Vitamin A berlebih berbahaya' },
              { name: 'Lalapan mentah', benefit: 'Risiko kontaminasi bakteri' }
            ]}
          />
        </div>
      )}

      {/* Supplement Guide */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Suplemen yang Disarankan</h3>
        <div className="space-y-3">
          <div className="flex gap-3 p-3 bg-purple-50 rounded-lg">
            <Pill className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-800 text-sm">Asam Folat (400-800 mcg)</p>
              <p className="text-xs text-gray-600 mt-1">
                Mencegah cacat tabung saraf, mulai dari sebelum hamil
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-orange-50 rounded-lg">
            <Pill className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-800 text-sm">Zat Besi (27 mg)</p>
              <p className="text-xs text-gray-600 mt-1">
                Mencegah anemia dan mendukung perkembangan bayi
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
            <Pill className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-800 text-sm">Kalsium (1000 mg)</p>
              <p className="text-xs text-gray-600 mt-1">
                Untuk tulang dan gigi bayi, serta mencegah preeklampsia
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-yellow-50 rounded-lg">
            <Pill className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-800 text-sm">Vitamin D (600 IU)</p>
              <p className="text-xs text-gray-600 mt-1">
                Membantu penyerapan kalsium dan sistem kekebalan tubuh
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-teal-50 rounded-lg">
            <Pill className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-gray-800 text-sm">DHA (200-300 mg)</p>
              <p className="text-xs text-gray-600 mt-1">
                Omega-3 untuk perkembangan otak dan mata bayi
              </p>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-4 italic">
          * Konsultasikan dengan dokter sebelum mengonsumsi suplemen apapun
        </p>
      </div>
    </div>
  );
}

function FoodCategoryCard({
  title,
  icon,
  bgColor,
  foods
}: {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  foods: { name: string; benefit: string }[];
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="text-gray-800">{title}</h3>
      </div>
      <div className="space-y-2">
        {foods.map((food, index) => (
          <div
            key={index}
            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <p className="text-gray-800 text-sm">{food.name}</p>
            <p className="text-xs text-gray-600 mt-1">{food.benefit}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
