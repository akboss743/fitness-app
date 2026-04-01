import { ChevronLeft, Clock, CheckCircle } from 'lucide-react';
import { exerciseImages } from '../data/exercises';

const ExerciseDetail = ({ exercise, onBack, sportName, mode }) => {
  const getImageUrl = (imageKey) => {
    return exerciseImages[imageKey] || exerciseImages.default;
  };

  const sportIcon = sportName === 'Cricket' ? '🏏' :
    sportName === 'Football' ? '⚽' :
    sportName === 'Badminton' ? '🏸' :
    sportName === 'Running' ? '🏃' :
    sportName === 'Basketball' ? '🏀' : '🎾';

  return (
    <div className="page animate-fadeIn">
      <button className="back-btn" onClick={onBack}>
        <ChevronLeft size={20} />
        वापस जाएं
      </button>

      <div className="mx-4 mb-4">
        <img
          src={getImageUrl(exercise.image)}
          alt={exercise.title}
          className="exercise-image w-full"
          onError={(e) => {
            e.target.src = exerciseImages.default;
          }}
        />
      </div>

      <div className="glass p-6 mx-4 mb-4">
        <div className="text-center mb-6">
          <div className="text-5xl mb-4">{sportIcon}</div>
          <h1 className="text-2xl font-bold mb-2 text-white">{exercise.title}</h1>
          <p className="text-base mb-4" style={{ color: '#a1a1aa' }}>{exercise.titleHindi}</p>
          <div className="flex items-center justify-center gap-4">
            <span className="timer">
              <Clock size={16} />
              {exercise.duration}
            </span>
            <span className={`tag ${exercise.difficulty}`}>
              {exercise.difficulty === 'beginner' ? 'शुरुआती' :
               exercise.difficulty === 'intermediate' ? 'मध्यम' : 'उन्नत'}
            </span>
          </div>
        </div>
      </div>

      <div className="glass-light p-5 mx-4 mb-4">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
          <CheckCircle size={20} className="text-green-500" />
          कदम-दर-कदम निर्देश
        </h2>
        <ol className="space-y-4">
          {exercise.steps.map((step, index) => (
            <li key={index} className="flex gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                {index + 1}
              </span>
              <span className="pt-1 leading-relaxed text-white">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {exercise.tips && exercise.tips.length > 0 && (
        <div className="glass-light p-5 mx-4">
          <h2 className="text-lg font-bold mb-3 text-white">सुझाव</h2>
          <ul className="space-y-2">
            {exercise.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2 text-sm" style={{ color: '#a1a1aa' }}>
                <span className="text-orange-400">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="disclaimer mx-4 mt-4">
        <strong>स्वास्थ्य चेतावनी:</strong> ये व्यायाम केवल जानकारी के उद्देश्यों के लिए हैं। यदि आपको तेज दर्द, चक्कर आना, या कोई चिंताजनक लक्षण अनुभव होते हैं, तो तुरंत बंद करें और स्वास्थ्य पेशेवर से परामर्श करें।
      </div>
    </div>
  );
};

export default ExerciseDetail;
