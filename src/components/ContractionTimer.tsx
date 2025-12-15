import { useState, useEffect } from 'react';
import { Timer, Play, Pause, Trash2, AlertCircle } from 'lucide-react';

interface Contraction {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
}

export function ContractionTimer() {
  const [contractions, setContractions] = useState<Contraction[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [currentContraction, setCurrentContraction] = useState<Contraction | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && currentContraction) {
      interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - currentContraction.startTime.getTime()) / 1000);
        setElapsedTime(elapsed);
      }, 1000);
    } else {
      setElapsedTime(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, currentContraction]);

  const startContraction = () => {
    const newContraction: Contraction = {
      id: Date.now().toString(),
      startTime: new Date()
    };
    setCurrentContraction(newContraction);
    setIsActive(true);
  };

  const stopContraction = () => {
    if (currentContraction) {
      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - currentContraction.startTime.getTime()) / 1000);
      
      const completedContraction: Contraction = {
        ...currentContraction,
        endTime,
        duration
      };

      setContractions([completedContraction, ...contractions]);
      setCurrentContraction(null);
      setIsActive(false);
      setElapsedTime(0);
    }
  };

  const deleteContraction = (id: string) => {
    setContractions(contractions.filter(c => c.id !== id));
  };

  const clearAll = () => {
    setContractions([]);
    setCurrentContraction(null);
    setIsActive(false);
    setElapsedTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDateTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Calculate average frequency (time between contractions)
  const getAverageFrequency = () => {
    if (contractions.length < 2) return null;
    
    const frequencies: number[] = [];
    for (let i = 0; i < contractions.length - 1; i++) {
      const timeBetween = Math.floor(
        (contractions[i].startTime.getTime() - contractions[i + 1].startTime.getTime()) / 1000
      );
      frequencies.push(timeBetween);
    }

    const average = frequencies.reduce((a, b) => a + b, 0) / frequencies.length;
    return Math.floor(average);
  };

  // Calculate average duration
  const getAverageDuration = () => {
    if (contractions.length === 0) return null;
    
    const durations = contractions
      .filter(c => c.duration !== undefined)
      .map(c => c.duration!);
    
    if (durations.length === 0) return null;
    
    const average = durations.reduce((a, b) => a + b, 0) / durations.length;
    return Math.floor(average);
  };

  const averageFrequency = getAverageFrequency();
  const averageDuration = getAverageDuration();

  // Warning: contractions are getting close
  const showWarning = averageFrequency !== null && averageFrequency < 300; // less than 5 minutes apart

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-orange-500 rounded-xl flex items-center justify-center">
            <Timer className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-800">Pencatat Kontraksi</h2>
            <p className="text-sm text-gray-600">
              Catat waktu dan durasi kontraksi
            </p>
          </div>
        </div>

        {/* Warning Alert */}
        {showWarning && (
          <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-4">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-800 text-sm">Perhatian: Kontraksi Teratur!</p>
              <p className="text-xs text-red-600 mt-1">
                Kontraksi Anda terjadi dengan jarak kurang dari 5 menit. Segera hubungi dokter atau ke rumah sakit.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Timer Display */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4 text-gray-800 font-mono">
            {formatTime(elapsedTime)}
          </div>
          <p className="text-gray-600">
            {isActive ? 'Kontraksi sedang berlangsung...' : 'Mulai catat kontraksi'}
          </p>
        </div>

        <div className="flex gap-4">
          {!isActive ? (
            <button
              onClick={startContraction}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-400 to-orange-500 text-white py-4 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Play className="w-5 h-5" />
              <span>Mulai Kontraksi</span>
            </button>
          ) : (
            <button
              onClick={stopContraction}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Pause className="w-5 h-5" />
              <span>Stop Kontraksi</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      {contractions.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Rata-rata Durasi</p>
            <p className="text-2xl text-gray-800">
              {averageDuration !== null ? formatTime(averageDuration) : '-'}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Rata-rata Jarak</p>
            <p className="text-2xl text-gray-800">
              {averageFrequency !== null ? formatTime(averageFrequency) : '-'}
            </p>
          </div>
        </div>
      )}

      {/* Contraction History */}
      {contractions.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">Riwayat Kontraksi ({contractions.length})</h3>
            <button
              onClick={clearAll}
              className="text-sm text-red-600 hover:text-red-700 transition-colors"
            >
              Hapus Semua
            </button>
          </div>

          <div className="space-y-2">
            {contractions.map((contraction, index) => {
              const nextContraction = contractions[index + 1];
              const timeBetween = nextContraction
                ? Math.floor(
                    (contraction.startTime.getTime() - nextContraction.startTime.getTime()) / 1000
                  )
                : null;

              return (
                <div key={contraction.id}>
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="text-gray-800">
                          {formatDateTime(contraction.startTime)}
                        </p>
                        {contraction.duration && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                            {formatTime(contraction.duration)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">
                        Durasi kontraksi
                      </p>
                    </div>

                    <button
                      onClick={() => deleteContraction(contraction.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {timeBetween !== null && (
                    <div className="flex items-center justify-center py-2">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 border-l border-b border-gray-300"></div>
                        <span>Jarak: {formatTime(timeBetween)}</span>
                        <div className="w-2 h-2 border-l border-t border-gray-300"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Info Guide */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-gray-800 mb-4">Kapan Harus ke Rumah Sakit?</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex gap-3 p-3 bg-yellow-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-800 mb-1">Aturan 5-1-1 (Kehamilan Pertama)</p>
              <p className="text-xs text-gray-600">
                Kontraksi setiap 5 menit, berlangsung 1 menit, sudah 1 jam
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-orange-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-800 mb-1">Aturan 3-1-1 (Kehamilan Kedua & Seterusnya)</p>
              <p className="text-xs text-gray-600">
                Kontraksi setiap 3 menit, berlangsung 1 menit, sudah 1 jam
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-3 bg-red-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-800 mb-1">Segera ke RS jika:</p>
              <ul className="text-xs text-gray-600 mt-1 space-y-1">
                <li>• Ketuban pecah</li>
                <li>• Pendarahan</li>
                <li>• Gerakan bayi berkurang drastis</li>
                <li>• Kontraksi sangat menyakitkan</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {contractions.length === 0 && !isActive && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Timer className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada kontraksi tercatat</p>
          <p className="text-sm text-gray-400 mt-2">
            Klik "Mulai Kontraksi" saat kontraksi dimulai
          </p>
        </div>
      )}
    </div>
  );
}
