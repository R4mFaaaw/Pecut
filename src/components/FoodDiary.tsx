import { useState } from 'react';
import { BookOpen, Plus, Coffee, Sun, Sunset, Moon, TrendingUp, Trash2 } from 'lucide-react';

interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foods: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  date: string;
  time: string;
}

export function FoodDiary() {
  const [meals, setMeals] = useState<Meal[]>([
    {
      id: '1',
      type: 'breakfast',
      foods: 'Nasi goreng telur, jus jeruk',
      calories: 450,
      protein: 18,
      carbs: 60,
      fat: 15,
      date: '2024-12-15',
      time: '07:30'
    },
    {
      id: '2',
      type: 'lunch',
      foods: 'Ayam bakar, nasi putih, sayur bayam, tempe',
      calories: 550,
      protein: 35,
      carbs: 70,
      fat: 12,
      date: '2024-12-15',
      time: '12:30'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
    foods: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5)
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMeal: Meal = {
      id: Date.now().toString(),
      type: formData.type,
      foods: formData.foods,
      calories: parseInt(formData.calories) || 0,
      protein: parseInt(formData.protein) || 0,
      carbs: parseInt(formData.carbs) || 0,
      fat: parseInt(formData.fat) || 0,
      date: formData.date,
      time: formData.time
    };
    setMeals([...meals, newMeal]);
    setFormData({
      type: 'breakfast',
      foods: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5)
    });
    setShowForm(false);
  };

  const deleteMeal = (id: string) => {
    setMeals(meals.filter(m => m.id !== id));
  };

  // Calculate today's totals
  const today = new Date().toISOString().split('T')[0];
  const todaysMeals = meals.filter(m => m.date === today);
  const totalCalories = todaysMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todaysMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = todaysMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = todaysMeals.reduce((sum, m) => sum + m.fat, 0);

  // Recommended daily intake for pregnant women
  const recommendedCalories = 2200;
  const recommendedProtein = 71;
  const recommendedCarbs = 175;
  const recommendedFat = 70;

  const getMealIcon = (type: string) => {
    switch (type) {
      case 'breakfast':
        return <Coffee className="w-5 h-5" />;
      case 'lunch':
        return <Sun className="w-5 h-5" />;
      case 'dinner':
        return <Sunset className="w-5 h-5" />;
      case 'snack':
        return <Moon className="w-5 h-5" />;
      default:
        return <Coffee className="w-5 h-5" />;
    }
  };

  const getMealLabel = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'Sarapan';
      case 'lunch':
        return 'Makan Siang';
      case 'dinner':
        return 'Makan Malam';
      case 'snack':
        return 'Camilan';
      default:
        return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-gray-800">Catatan Gizi Harian</h2>
              <p className="text-sm text-gray-600">
                Catat asupan makanan dan nutrisi Anda
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Makanan</span>
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Catat Makanan</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Waktu Makan *
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['breakfast', 'lunch', 'dinner', 'snack'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, type: type as any })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.type === type
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      {getMealIcon(type)}
                      <span className="text-xs text-gray-700">{getMealLabel(type)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Deskripsi Makanan *
              </label>
              <textarea
                required
                value={formData.foods}
                onChange={(e) => setFormData({ ...formData, foods: e.target.value })}
                placeholder="Contoh: Nasi putih, ayam goreng, sayur bayam"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Kalori (kkal)
                </label>
                <input
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  placeholder="450"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Protein (g)
                </label>
                <input
                  type="number"
                  value={formData.protein}
                  onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                  placeholder="20"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Karbohidrat (g)
                </label>
                <input
                  type="number"
                  value={formData.carbs}
                  onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                  placeholder="60"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Lemak (g)
                </label>
                <input
                  type="number"
                  value={formData.fat}
                  onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                  placeholder="15"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-orange-400 to-red-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Daily Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-orange-600" />
          <h3 className="text-gray-800">Ringkasan Hari Ini</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NutritionStat
            label="Kalori"
            value={totalCalories}
            target={recommendedCalories}
            unit="kkal"
            color="orange"
          />
          <NutritionStat
            label="Protein"
            value={totalProtein}
            target={recommendedProtein}
            unit="g"
            color="purple"
          />
          <NutritionStat
            label="Karbohidrat"
            value={totalCarbs}
            target={recommendedCarbs}
            unit="g"
            color="blue"
          />
          <NutritionStat
            label="Lemak"
            value={totalFat}
            target={recommendedFat}
            unit="g"
            color="green"
          />
        </div>
      </div>

      {/* Meal History */}
      {meals.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-gray-800 mb-4">Riwayat Makanan</h3>
          <div className="space-y-3">
            {[...meals].reverse().map((meal) => (
              <div key={meal.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      {getMealIcon(meal.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-orange-600">{getMealLabel(meal.type)}</span>
                        <span className="text-xs text-gray-500">
                          {meal.date} • {meal.time}
                        </span>
                      </div>
                      <p className="text-gray-800 text-sm mb-2">{meal.foods}</p>
                      <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                        {meal.calories > 0 && (
                          <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded">
                            {meal.calories} kkal
                          </span>
                        )}
                        {meal.protein > 0 && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded">
                            P: {meal.protein}g
                          </span>
                        )}
                        {meal.carbs > 0 && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                            C: {meal.carbs}g
                          </span>
                        )}
                        {meal.fat > 0 && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                            F: {meal.fat}g
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteMeal(meal.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {meals.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada catatan makanan</p>
          <p className="text-sm text-gray-400 mt-2">
            Klik "Tambah Makanan" untuk mulai mencatat
          </p>
        </div>
      )}
    </div>
  );
}

function NutritionStat({
  label,
  value,
  target,
  unit,
  color
}: {
  label: string;
  value: number;
  target: number;
  unit: string;
  color: string;
}) {
  const percentage = Math.min((value / target) * 100, 100);
  const colorClasses = {
    orange: 'from-orange-400 to-red-500',
    purple: 'from-purple-400 to-purple-600',
    blue: 'from-blue-400 to-blue-600',
    green: 'from-green-400 to-green-600'
  };

  return (
    <div className="p-4 bg-gray-50 rounded-xl">
      <p className="text-sm text-gray-600 mb-2">{label}</p>
      <p className="text-2xl text-gray-800 mb-2">
        {value} <span className="text-sm text-gray-500">/ {target} {unit}</span>
      </p>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color as keyof typeof colorClasses]} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(0)}% dari target</p>
    </div>
  );
}
