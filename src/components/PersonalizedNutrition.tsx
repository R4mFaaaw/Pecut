import { useState } from 'react';
import { Sparkles, User, Activity, Target, Apple, Info } from 'lucide-react';

interface UserProfile {
  age: number;
  weight: number;
  height: number;
  pregnancyWeek: number;
  activityLevel: 'low' | 'moderate' | 'high';
  allergies: string[];
  conditions: string[];
}

export function PersonalizedNutrition() {
  const [profile, setProfile] = useState<UserProfile>({
    age: 28,
    weight: 62,
    height: 160,
    pregnancyWeek: 20,
    activityLevel: 'moderate',
    allergies: [],
    conditions: []
  });

  const [showProfileForm, setShowProfileForm] = useState(false);

  // Calculate personalized recommendations
  const calculateBMI = () => {
    const heightInMeters = profile.height / 100;
    return profile.weight / (heightInMeters * heightInMeters);
  };

  const getCalorieNeeds = () => {
    const basalMetabolicRate = 655 + (9.6 * profile.weight) + (1.8 * profile.height) - (4.7 * profile.age);
    const activityMultipliers = {
      low: 1.2,
      moderate: 1.5,
      high: 1.7
    };
    const baseCalories = basalMetabolicRate * activityMultipliers[profile.activityLevel];
    
    // Add pregnancy calories based on trimester
    let pregnancyExtra = 0;
    if (profile.pregnancyWeek <= 13) {
      pregnancyExtra = 0; // First trimester
    } else if (profile.pregnancyWeek <= 26) {
      pregnancyExtra = 340; // Second trimester
    } else {
      pregnancyExtra = 450; // Third trimester
    }
    
    return Math.round(baseCalories + pregnancyExtra);
  };

  const getProteinNeeds = () => {
    // 1.1 g per kg body weight for pregnant women
    return Math.round(profile.weight * 1.1);
  };

  const getRecommendations = () => {
    const bmi = calculateBMI();
    const trimester = profile.pregnancyWeek <= 13 ? 1 : profile.pregnancyWeek <= 26 ? 2 : 3;
    const recommendations = [];

    // BMI-based recommendations
    if (bmi < 18.5) {
      recommendations.push({
        title: 'Tingkatkan Asupan Kalori',
        description: 'BMI Anda di bawah normal. Konsumsi makanan bergizi tinggi kalori seperti alpukat, kacang-kacangan, dan susu full cream.',
        type: 'warning'
      });
    } else if (bmi > 25) {
      recommendations.push({
        title: 'Kontrol Porsi Makan',
        description: 'BMI Anda di atas normal. Fokus pada makanan bergizi dengan porsi terkontrol. Hindari makanan tinggi gula dan lemak jenuh.',
        type: 'info'
      });
    }

    // Trimester-based recommendations
    if (trimester === 1) {
      recommendations.push({
        title: 'Fokus pada Asam Folat',
        description: 'Trimester pertama adalah waktu krusial untuk perkembangan saraf bayi. Konsumsi sayuran hijau, jeruk, dan suplemen asam folat 400-800 mcg.',
        type: 'success'
      });
      recommendations.push({
        title: 'Atasi Mual dengan Jahe',
        description: 'Jika mengalami mual, coba teh jahe atau permen jahe. Makan dalam porsi kecil tapi sering.',
        type: 'info'
      });
    } else if (trimester === 2) {
      recommendations.push({
        title: 'Tingkatkan Zat Besi',
        description: 'Kebutuhan zat besi meningkat di trimester kedua. Konsumsi daging merah, bayam, dan kacang-kacangan. Kombinasikan dengan vitamin C untuk penyerapan lebih baik.',
        type: 'success'
      });
      recommendations.push({
        title: 'Perbanyak Kalsium',
        description: 'Tulang bayi sedang berkembang pesat. Konsumsi susu, yogurt, keju, dan sayuran hijau untuk memenuhi kebutuhan kalsium 1000 mg/hari.',
        type: 'success'
      });
    } else {
      recommendations.push({
        title: 'Konsumsi DHA untuk Otak Bayi',
        description: 'Trimester ketiga penting untuk perkembangan otak bayi. Konsumsi ikan salmon, sarden, atau suplemen DHA 200-300 mg/hari.',
        type: 'success'
      });
      recommendations.push({
        title: 'Makan Sedikit Tapi Sering',
        description: 'Perut tertekan oleh rahim yang membesar. Makan 5-6 kali sehari dengan porsi kecil untuk menghindari heartburn.',
        type: 'info'
      });
    }

    // Activity level recommendations
    if (profile.activityLevel === 'low') {
      recommendations.push({
        title: 'Tingkatkan Aktivitas Fisik',
        description: 'Olahraga ringan seperti jalan kaki 30 menit sehari dapat membantu kesehatan ibu dan bayi.',
        type: 'info'
      });
    }

    return recommendations;
  };

  const getMealPlan = () => {
    const trimester = profile.pregnancyWeek <= 13 ? 1 : profile.pregnancyWeek <= 26 ? 2 : 3;
    
    const mealPlans = {
      1: {
        breakfast: [
          'Oatmeal dengan pisang dan kacang almond',
          'Telur rebus + roti gandum + alpukat',
          'Smoothie bayam, pisang, yogurt, chia seeds'
        ],
        lunch: [
          'Nasi merah + ikan salmon panggang + tumis brokoli',
          'Quinoa bowl + ayam panggang + salad sayur',
          'Nasi + sup ayam + sayur bayam + tempe'
        ],
        dinner: [
          'Nasi + ikan bakar + sayur sop + tahu',
          'Pasta gandum + saus tomat + daging sapi cincang',
          'Nasi + ayam kari + sayur kangkung'
        ],
        snack: [
          'Yogurt dengan buah berry',
          'Kacang almond dan kurma',
          'Smoothie mangga dengan susu'
        ]
      },
      2: {
        breakfast: [
          'Nasi tim + telur + wortel + bayam',
          'Pancake gandum + madu + strawberry',
          'Bubur kacang hijau + roti gandum'
        ],
        lunch: [
          'Nasi merah + rendang daging + sayur asem + tempe',
          'Nasi + ikan tongkol + tumis kangkung + tahu',
          'Mie gandum + bakso ayam + sayur sawi'
        ],
        dinner: [
          'Nasi + ayam goreng + sayur bening + tempe',
          'Nasi merah + ikan pepes + tumis kacang panjang',
          'Nasi + daging semur + sayur sop'
        ],
        snack: [
          'Susu + biskuit gandum',
          'Buah naga dan jeruk',
          'Edamame rebus'
        ]
      },
      3: {
        breakfast: [
          'Roti gandum + selai kacang + pisang + susu',
          'Nasi goreng telur + sayuran',
          'Bubur ayam + telur rebus'
        ],
        lunch: [
          'Nasi + ikan salmon teriyaki + salad + tempe',
          'Nasi merah + ayam rica-rica + sayur asem',
          'Pasta + daging bolognese + salad'
        ],
        dinner: [
          'Nasi + ikan gurame + sayur lodeh + tempe',
          'Nasi + ayam bumbu bali + tumis buncis',
          'Sop daging + nasi + sayur'
        ],
        snack: [
          'Alpukat smoothie',
          'Kacang mede dan kurma',
          'Puding susu'
        ]
      }
    };

    return mealPlans[trimester as keyof typeof mealPlans];
  };

  const bmi = calculateBMI();
  const calorieNeeds = getCalorieNeeds();
  const proteinNeeds = getProteinNeeds();
  const recommendations = getRecommendations();
  const mealPlan = getMealPlan();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Rekomendasi Nutrisi Personal</h2>
              <p className="text-sm text-gray-600">
                Disesuaikan dengan kondisi dan kebutuhan Anda
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowProfileForm(!showProfileForm)}
            className="flex items-center gap-2 text-purple-600 hover:bg-purple-50 px-4 py-2 rounded-lg transition-colors"
          >
            <User className="w-4 h-4" />
            <span>Edit Profil</span>
          </button>
        </div>
      </div>

      {/* Profile Form */}
      {showProfileForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Profil Kesehatan</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Usia</label>
                <input
                  type="number"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Minggu Kehamilan</label>
                <input
                  type="number"
                  value={profile.pregnancyWeek}
                  onChange={(e) => setProfile({ ...profile, pregnancyWeek: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Berat Badan (kg)</label>
                <input
                  type="number"
                  value={profile.weight}
                  onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Tinggi Badan (cm)</label>
                <input
                  type="number"
                  value={profile.height}
                  onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Tingkat Aktivitas</label>
              <select
                value={profile.activityLevel}
                onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="low">Rendah (jarang olahraga)</option>
                <option value="moderate">Sedang (olahraga 1-3x/minggu)</option>
                <option value="high">Tinggi (olahraga 4-7x/minggu)</option>
              </select>
            </div>

            <button
              onClick={() => setShowProfileForm(false)}
              className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
            >
              Simpan Profil
            </button>
          </div>
        </div>
      )}

      {/* Nutritional Needs */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Kebutuhan Nutrisi Harian Anda</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-orange-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-gray-600">Kalori</span>
            </div>
            <p className="text-2xl text-gray-800">{calorieNeeds}</p>
            <p className="text-xs text-gray-500 mt-1">kkal/hari</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Apple className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-gray-600">Protein</span>
            </div>
            <p className="text-2xl text-gray-800">{proteinNeeds}</p>
            <p className="text-xs text-gray-500 mt-1">gram/hari</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">BMI</span>
            </div>
            <p className="text-2xl text-gray-800">{bmi.toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">
              {bmi < 18.5 ? 'Kurang' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Lebih' : 'Obesitas'}
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">Trimester</span>
            </div>
            <p className="text-2xl text-gray-800">
              {profile.pregnancyWeek <= 13 ? '1' : profile.pregnancyWeek <= 26 ? '2' : '3'}
            </p>
            <p className="text-xs text-gray-500 mt-1">Minggu {profile.pregnancyWeek}</p>
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Rekomendasi Khusus untuk Anda</h3>
        <div className="space-y-3">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg ${
                rec.type === 'success'
                  ? 'bg-green-50 border border-green-200'
                  : rec.type === 'warning'
                  ? 'bg-yellow-50 border border-yellow-200'
                  : 'bg-blue-50 border border-blue-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <Sparkles
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    rec.type === 'success'
                      ? 'text-green-600'
                      : rec.type === 'warning'
                      ? 'text-yellow-600'
                      : 'text-blue-600'
                  }`}
                />
                <div>
                  <p className="text-gray-800 mb-1">{rec.title}</p>
                  <p className="text-sm text-gray-600">{rec.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Plan Suggestions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Saran Menu Harian</h3>
        <div className="space-y-4">
          <MealPlanCard title="Sarapan" icon="☕" meals={mealPlan.breakfast} color="orange" />
          <MealPlanCard title="Makan Siang" icon="☀️" meals={mealPlan.lunch} color="yellow" />
          <MealPlanCard title="Makan Malam" icon="🌙" meals={mealPlan.dinner} color="purple" />
          <MealPlanCard title="Camilan" icon="🍎" meals={mealPlan.snack} color="green" />
        </div>
      </div>

      {/* Hydration Reminder */}
      <div className="bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-2xl">💧</span>
          </div>
          <h3>Jangan Lupa Minum Air!</h3>
        </div>
        <p className="text-sm text-white/90 mb-2">
          Target: 8-10 gelas (2-2.5 liter) per hari
        </p>
        <p className="text-xs text-white/80">
          Air membantu pembentukan cairan ketuban, melancarkan pencernaan, dan mencegah dehidrasi
        </p>
      </div>
    </div>
  );
}

function MealPlanCard({
  title,
  icon,
  meals,
  color
}: {
  title: string;
  icon: string;
  meals: string[];
  color: string;
}) {
  const colorClasses = {
    orange: 'bg-orange-50 border-orange-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    purple: 'bg-purple-50 border-purple-200',
    green: 'bg-green-50 border-green-200'
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h4 className="text-gray-800">{title}</h4>
      </div>
      <ul className="space-y-2">
        {meals.map((meal, index) => (
          <li key={index} className="flex gap-2 text-sm text-gray-700">
            <span className="text-purple-500">•</span>
            <span>{meal}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
