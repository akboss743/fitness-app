import { ChevronRight, Clock, Zap, Wind } from 'lucide-react';
import { exercises, exerciseImages } from '../data/exercises';

const ExerciseList = ({ sport, mode, onBack, onSelectExercise }) => {
  const sportExercises = exercises[sport.id]?.[mode] || [];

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

  const modeTitle = mode === 'warmup' ? 'वार्म-अप' : 'रिकवरी';
  const modeIcon = mode === 'warmup' ? Zap : Wind;
  const ModeIcon = modeIcon;

  const getImageUrl = (imageKey) => {
    return exerciseImages[imageKey] || exerciseImages.default;
  };

  return (
    <div className="page animate-fadeIn">
      <button className="back-btn" onClick={onBack}>
        <ChevronRight className="rotate-180" size={20} />
        वापस
      </button>

      <div className="text-center mb-6 px-4">
        <div className="text-4xl mb-3">{getSportIcon(sport.id)}</div>
        <div className="flex items-center justify-center gap-3">
          <ModeIcon size={24} className={mode === 'warmup' ? 'text-orange-400' : 'text-blue-400'} />
          <h1 className="page-title">{modeTitle}</h1>
        </div>
        <p className="text-sm mt-2" style={{ color: '#a1a1aa' }}>
          {sport.name} - {sportExercises.length} व्यायाम
        </p>
      </div>

      <div className="exercise-list">
        {sportExercises.map((exercise, index) => (
          <div
            key={exercise.id}
            className="exercise-card flex items-center gap-4"
            onClick={() => onSelectExercise(exercise)}
          >
            <img
              src={getImageUrl(exercise.image)}
              alt={exercise.title}
              className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
              onError={(e) => {
                e.target.src = exerciseImages.default;
              }}
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base truncate text-white">
                {exercise.title}
              </h3>
              <p className="text-xs truncate mt-0.5" style={{ color: '#71717a' }}>
                {exercise.titleHindi}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="timer text-xs">
                  <Clock size={12} />
                  {exercise.duration}
                </span>
                <span className={`tag ${exercise.difficulty} text-xs`}>
                  {exercise.difficulty === 'beginner' ? 'शुरुआती' :
                   exercise.difficulty === 'intermediate' ? 'मध्यम' : 'उन्नत'}
                </span>
              </div>
            </div>
            <ChevronRight className="text-slate-400 flex-shrink-0" size={22} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExerciseList;
