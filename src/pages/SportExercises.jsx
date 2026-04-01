import { ChevronLeft, Zap, Wind, Clock } from 'lucide-react';
import { exercises } from '../data/exercises';

const SportExercises = ({ sport, onBack, onSelectMode }) => {
  const sportExercises = exercises[sport.id];

  if (!sportExercises) {
    return (
      <div className="page animate-fadeIn">
        <button className="back-btn" onClick={onBack}>
          <ChevronLeft size={20} />
          वापस
        </button>
        <p className="text-center mt-8" style={{ color: 'var(--text-medium)' }}>
          इस खेल के लिए अभी व्यायाम उपलब्ध नहीं हैं।
        </p>
      </div>
    );
  }

  const getSportIcon = (sportId) => {
    const icons = {
      cricket: '🏏',
      football: '⚽',
      badminton: '🏸',
      running: '🏃',
      basketball: '🏀',
      tennis: '🎾'
    };
    return icons[sportId] || '🎮';
  };

  return (
    <div className="page animate-fadeIn">
      <button className="back-btn" onClick={onBack}>
        <ChevronLeft size={20} />
        वापस
      </button>

      <div className="text-center mb-8 px-4">
        <div className="text-5xl mb-4">{getSportIcon(sport.id)}</div>
        <h1 className="page-title">{sport.name}</h1>
        <p className="page-subtitle">अपना विकल्प चुनें</p>
      </div>

      <div className="px-4 space-y-4">
        {/* Warm-up Card */}
        <div
          className="mode-card warmup glass cursor-pointer"
          onClick={() => onSelectMode('warmup')}
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
              <Zap size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-xl mb-1 text-white">
                वार्म-अप
              </h3>
              <p className="text-sm mb-2" style={{ color: '#a1a1aa' }}>
                मैच से पहले शरीर को तैयार करें
              </p>
              <div className="flex items-center gap-2">
                <span className="timer text-xs">
                  <Clock size={12} />
                  {sportExercises.warmup?.length || 0} व्यायाम
                </span>
              </div>
            </div>
            <ChevronLeft className="text-orange-400 rotate-180" size={28} />
          </div>
        </div>

        {/* Recovery Card */}
        <div
          className="mode-card recovery glass cursor-pointer"
          onClick={() => onSelectMode('recovery')}
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
              <Wind size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-xl mb-1 text-white">
                रिकवरी
              </h3>
              <p className="text-sm mb-2" style={{ color: '#a1a1aa' }}>
                मैच के बाद शरीर को आराम दें
              </p>
              <div className="flex items-center gap-2">
                <span className="timer text-xs">
                  <Clock size={12} />
                  {sportExercises.recovery?.length || 0} व्यायाम
                </span>
              </div>
            </div>
            <ChevronLeft className="text-blue-400 rotate-180" size={28} />
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="glass mx-4 mt-8 p-5">
        <h3 className="font-bold text-lg mb-3 text-white">
          💡 सुझाव
        </h3>
        <ul className="space-y-2 text-sm" style={{ color: '#a1a1aa' }}>
          <li>• व्यायाम करने से पहले 5-10 मिनट वार्म-अप करें</li>
          <li>• व्यायाम के दौरान सांस सामान्य रखें</li>
          <li>• यदि दर्द हो तो व्यायाम तुरंत बंद करें</li>
          <li>• रिकवरी व्यायाम मैच के 30 मिनट के भीतर करें</li>
        </ul>
      </div>
    </div>
  );
};

export default SportExercises;
