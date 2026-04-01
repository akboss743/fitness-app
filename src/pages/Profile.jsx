import { User, Target, Award, TrendingUp, Zap, Heart } from 'lucide-react';

const Profile = ({ onBack }) => {
  const userStats = {
    workoutsCompleted: 12,
    streakDays: 5,
    favoriteSport: 'क्रिकेट',
    totalMinutes: 180
  };

  const achievements = [
    { id: 1, name: 'पहला कदम', icon: '🎯', earned: true },
    { id: 2, name: 'सप्ताह योद्धा', icon: '🔥', earned: true },
    { id: 3, name: 'रिकवरी प्रो', icon: '💪', earned: false },
    { id: 4, name: 'इंजरी जागरूक', icon: '🛡️', earned: true },
    { id: 5, name: 'स्पोर्ट मास्टर', icon: '🏆', earned: false },
  ];

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center mb-4 shadow-lg">
          <User size={48} className="text-white" />
        </div>
        <h1 className="page-title">खिलाड़ी</h1>
        <p className="page-subtitle">खेल प्रेमी</p>
      </div>

      <div className="grid grid-cols-2 gap-4 px-4 mb-6">
        <div className="clay-card text-center">
          <Target className="mx-auto mb-2 text-indigo-500" size={24} />
          <div className="text-2xl font-bold text-white">{userStats.workoutsCompleted}</div>
          <div className="text-xs" style={{ color: '#71717a' }}>वर्कआउट</div>
        </div>
        <div className="clay-card text-center">
          <Zap className="mx-auto mb-2 text-orange-500" size={24} />
          <div className="text-2xl font-bold text-white">{userStats.streakDays}</div>
          <div className="text-xs" style={{ color: '#71717a' }}>दिन की स्ट्रीक</div>
        </div>
        <div className="clay-card text-center">
          <Heart className="mx-auto mb-2 text-red-500" size={24} />
          <div className="text-lg font-bold text-white">{userStats.favoriteSport}</div>
          <div className="text-xs" style={{ color: '#71717a' }}>पसंदीदा</div>
        </div>
        <div className="clay-card text-center">
          <TrendingUp className="mx-auto mb-2 text-green-500" size={24} />
          <div className="text-2xl font-bold text-white">{userStats.totalMinutes}</div>
          <div className="text-xs" style={{ color: '#71717a' }}>मिनट</div>
        </div>
      </div>

      <div className="px-4">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
          <Award size={20} className="text-purple-500" />
          उपलब्धियां
        </h2>
        <div className="grid grid-cols-5 gap-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`clay-card text-center p-3 ${achievement.earned ? '' : 'opacity-40'}`}
              title={achievement.name}
            >
              <div className="text-2xl mb-1">{achievement.icon}</div>
              <div className="text-xs">{achievement.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold mb-4 text-white">जल्द आ रहा है</h2>
        <div className="glass p-4 rounded-xl">
          <ul className="space-y-2 text-sm" style={{ color: '#a1a1aa' }}>
            <li>• व्यक्तिगत वर्कआउट प्लान</li>
            <li>• प्रगति ट्रैकिंग और विश्लेषण</li>
            <li>• वीडियो व्यायाम लाइब्रेरी</li>
            <li>• रिमाइंडर नोटिफिकेशन</li>
            <li>• सोशल शेयरिंग फीचर्स</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Profile;
