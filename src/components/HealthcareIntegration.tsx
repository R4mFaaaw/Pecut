import { useState } from 'react';
import { Stethoscope, MessageCircle, Phone, Video, FileText, Send, Hospital, User, Clock } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'doctor';
  text: string;
  timestamp: Date;
}

interface HealthcareProvider {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  phone: string;
  online: boolean;
}

export function HealthcareIntegration() {
  const [activeTab, setActiveTab] = useState<'chat' | 'doctors' | 'records'>('doctors');
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'doctor',
      text: 'Selamat pagi! Ada yang bisa saya bantu?',
      timestamp: new Date('2024-12-15T09:00:00')
    },
    {
      id: '2',
      sender: 'user',
      text: 'Pagi dok, saya ingin konsultasi tentang hasil lab saya.',
      timestamp: new Date('2024-12-15T09:02:00')
    },
    {
      id: '3',
      sender: 'doctor',
      text: 'Baik, hasil lab Anda sudah saya review. Secara keseluruhan hasilnya baik. Hemoglobin Anda normal.',
      timestamp: new Date('2024-12-15T09:05:00')
    }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const doctors: HealthcareProvider[] = [
    {
      id: '1',
      name: 'Dr. Sarah Wijaya, SpOG',
      specialty: 'Dokter Kandungan',
      hospital: 'RS Bunda Sehat',
      phone: '(021) 1234-5678',
      online: true
    },
    {
      id: '2',
      name: 'Dr. Amanda Chen, SpA',
      specialty: 'Dokter Anak',
      hospital: 'Klinik Ibu & Anak Sejahtera',
      phone: '(021) 8765-4321',
      online: false
    },
    {
      id: '3',
      name: 'Dr. Ratna Sari, SpGK',
      specialty: 'Dokter Gizi',
      hospital: 'RS Sehat Sentosa',
      phone: '(021) 5555-6666',
      online: true
    },
    {
      id: '4',
      name: 'Bidan Maya',
      specialty: 'Bidan',
      hospital: 'Klinik Bersalin Harapan',
      phone: '(021) 7777-8888',
      online: true
    }
  ];

  const medicalRecords = [
    {
      id: '1',
      date: '2024-12-10',
      type: 'Pemeriksaan Rutin',
      doctor: 'Dr. Sarah Wijaya, SpOG',
      summary: 'Kondisi ibu dan janin baik. Tekanan darah normal (120/80). Detak jantung janin normal.',
      files: ['Hasil USG', 'Hasil Lab']
    },
    {
      id: '2',
      date: '2024-11-25',
      type: 'USG',
      doctor: 'Dr. Sarah Wijaya, SpOG',
      summary: 'Perkembangan janin sesuai usia kehamilan. Semua organ berkembang normal.',
      files: ['Gambar USG']
    },
    {
      id: '3',
      date: '2024-11-10',
      type: 'Tes Darah',
      doctor: 'Dr. Sarah Wijaya, SpOG',
      summary: 'Hemoglobin 12.5 g/dL (normal). Gula darah puasa 85 mg/dL (normal).',
      files: ['Hasil Lab Lengkap']
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: 'user',
        text: newMessage,
        timestamp: new Date()
      };
      setMessages([...messages, message]);
      setNewMessage('');

      // Simulate doctor response
      setTimeout(() => {
        const response: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'doctor',
          text: 'Terima kasih atas pertanyaannya. Saya akan segera merespon.',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, response]);
      }, 2000);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-800">Integrasi Tenaga Kesehatan</h2>
            <p className="text-sm text-gray-600">
              Konsultasi dan akses ke tenaga kesehatan
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-lg p-2">
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setActiveTab('doctors')}
            className={`py-3 px-4 rounded-lg transition-all ${
              activeTab === 'doctors'
                ? 'bg-gradient-to-br from-teal-400 to-cyan-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Hospital className="w-4 h-4" />
              <span className="text-sm">Dokter</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 px-4 rounded-lg transition-all ${
              activeTab === 'chat'
                ? 'bg-gradient-to-br from-teal-400 to-cyan-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">Chat</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('records')}
            className={`py-3 px-4 rounded-lg transition-all ${
              activeTab === 'records'
                ? 'bg-gradient-to-br from-teal-400 to-cyan-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <FileText className="w-4 h-4" />
              <span className="text-sm">Rekam Medis</span>
            </div>
          </button>
        </div>
      </div>

      {/* Doctors List */}
      {activeTab === 'doctors' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Tenaga Kesehatan Terdaftar</h3>
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-teal-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-gray-800">{doctor.name}</h4>
                          {doctor.online && (
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-sm text-teal-600 mb-1">{doctor.specialty}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                          <Hospital className="w-3 h-3" />
                          <span>{doctor.hospital}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Phone className="w-3 h-3" />
                          <span>{doctor.phone}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => {
                          setSelectedDoctor(doctor.id);
                          setActiveTab('chat');
                        }}
                        className="flex items-center gap-2 bg-teal-500 text-white px-3 py-2 rounded-lg hover:bg-teal-600 transition-colors text-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Chat</span>
                      </button>
                      <button className="flex items-center gap-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                        <Video className="w-4 h-4" />
                        <span>Video Call</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h3>Darurat 24/7</h3>
            </div>
            <p className="text-sm text-white/90 mb-3">
              Hubungi layanan darurat jika mengalami:
            </p>
            <ul className="text-sm text-white/90 space-y-1 mb-4">
              <li>• Pendarahan hebat</li>
              <li>• Kontraksi kuat sebelum waktunya</li>
              <li>• Air ketuban pecah</li>
              <li>• Gerakan bayi berkurang drastis</li>
            </ul>
            <div className="flex gap-2">
              <a
                href="tel:119"
                className="flex-1 bg-white text-red-600 py-2 px-4 rounded-lg text-center hover:bg-red-50 transition-colors"
              >
                <strong>119</strong> - Ambulans
              </a>
              <a
                href="tel:112"
                className="flex-1 bg-white text-red-600 py-2 px-4 rounded-lg text-center hover:bg-red-50 transition-colors"
              >
                <strong>112</strong> - Darurat
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Chat Interface */}
      {activeTab === 'chat' && (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 bg-gradient-to-r from-teal-400 to-cyan-500 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3>Dr. Sarah Wijaya, SpOG</h3>
                <p className="text-xs text-white/80">Online</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-teal-500 text-white'
                        : 'bg-white text-gray-800 shadow-sm'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-teal-100' : 'text-gray-400'
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ketik pesan..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
              <button
                onClick={handleSendMessage}
                className="bg-teal-500 text-white p-2 rounded-lg hover:bg-teal-600 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Medical Records */}
      {activeTab === 'records' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Riwayat Rekam Medis</h3>
            <div className="space-y-3">
              {medicalRecords.map((record) => (
                <div key={record.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-gray-800">{record.type}</h4>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(record.date).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{record.doctor}</p>
                      <p className="text-sm text-gray-700 mb-3">{record.summary}</p>
                      <div className="flex flex-wrap gap-2">
                        {record.files.map((file, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                          >
                            📎 {file}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="text-teal-600 hover:bg-teal-50 p-2 rounded-lg transition-colors">
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upload New Record */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Unggah Dokumen Medis</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-400 transition-colors cursor-pointer">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-1">Klik untuk upload atau drag & drop</p>
              <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
