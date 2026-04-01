import { useState } from 'react';
import { ChevronLeft, AlertTriangle, RefreshCw } from 'lucide-react';
import { bodyParts, painTypes, injuries, recoveryExercises } from '../data/injuries';

const InjuryAssistant = ({ onBack }) => {
  const [selectedBodyPart, setSelectedBodyPart] = useState(null);
  const [selectedPainType, setSelectedPainType] = useState(null);
  const [response, setResponse] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const handleBodyPartSelect = (bodyPart) => {
    setSelectedBodyPart(bodyPart);
    setSelectedPainType(null);
    setResponse(null);
  };

  const handlePainTypeSelect = (painType) => {
    setSelectedPainType(painType);
    generateResponse(painType);
  };

  const generateResponse = (painType) => {
    if (!selectedBodyPart) return;

    const injuryData = injuries[selectedBodyPart.id]?.[painType.id];
    if (!injuryData || injuryData.length === 0) {
      setResponse({
        text: "मुझे इस संयोजन के लिए विशिष्ट जानकारी नहीं है। कृपया उचित मूल्यांकन के लिए स्वास्थ्य पेशेवर से मिलें।",
        exercises: []
      });
      return;
    }

    const randomIndex = Math.floor(Math.random() * injuryData.length);
    const selectedResponse = injuryData[randomIndex];
    const responseText = selectedResponse.responses[Math.floor(Math.random() * selectedResponse.responses.length)];

    setResponse({
      text: responseText,
      exercises: selectedResponse.exercises || []
    });
  };

  const handleReset = () => {
    setSelectedBodyPart(null);
    setSelectedPainType(null);
    setResponse(null);
  };

  const handleNewResponse = () => {
    if (selectedPainType) {
      generateResponse(selectedPainType);
    }
  };

  const getExerciseDetails = (exerciseId) => {
    return recoveryExercises[exerciseId] || { title: exerciseId, duration: 'N/A', description: 'व्यायाम विवरण उपलब्ध नहीं' };
  };

  return (
    <div className="page animate-fadeIn">
      <button className="back-btn" onClick={onBack}>
        <ChevronLeft size={20} />
        वापस
      </button>

      <div className="text-center mb-6 px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-orange-500 mb-4">
          <AlertTriangle size={32} className="text-white" />
        </div>
        <h1 className="page-title">इंजरी असिस्टेंट</h1>
        <p className="text-sm" style={{ color: '#a1a1aa' }}>
          आम खेल चोटों के लिए प्रारंभिक मार्गदर्शन
        </p>
      </div>

      {showDisclaimer && (
        <div className="disclaimer mx-4 mb-4 flex items-start gap-3">
          <AlertTriangle size={20} className="flex-shrink-0 mt-0.5" />
          <div>
            <strong>महत्वपूर्ण:</strong> यह AI सहायक केवल सामान्य जानकारी प्रदान करता है। यह पेशेवर चिकित्सा सलाह, निदान, या उपचार का विकल्प नहीं है। किसी भी चिकित्सा स्थिति के बारे में अपने प्रश्नों के लिए हमेशा किसी योग्य स्वास्थ्य सेवा प्रदाता से परामर्श करें।
          </div>
        </div>
      )}

      {!selectedBodyPart && !response && (
        <div className="px-4">
          <h2 className="text-lg font-bold mb-4 text-white">
            कहाँ दर्द है?
          </h2>
          <div className="body-parts">
            {bodyParts.map((part) => (
              <button
                key={part.id}
                className="body-part-btn"
                onClick={() => handleBodyPartSelect(part)}
              >
                <div className="text-3xl mb-2">{part.icon}</div>
                <div className="text-sm font-medium">{part.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedBodyPart && !response && (
        <div className="animate-fadeIn">
          <div className="px-4 mb-4">
            <button className="text-sm font-medium" style={{ color: 'var(--primary)' }} onClick={() => setSelectedBodyPart(null)}>
              ← बदलें
            </button>
          </div>
          <div className="px-4">
            <h2 className="text-lg font-bold mb-4 text-white">
              {selectedBodyPart.name} में किस तरह का दर्द है?
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {painTypes.map((pain) => (
                <button
                  key={pain.id}
                  className="clay-button text-left"
                  style={{
                    background: selectedPainType?.id === pain.id
                      ? `linear-gradient(145deg, ${pain.color}30, ${pain.color}15)`
                      : 'linear-gradient(145deg, #2a2a3e, #1a1a2e)',
                    color: selectedPainType?.id === pain.id ? pain.color : '#ffffff'
                  }}
                  onClick={() => handlePainTypeSelect(pain)}
                >
                  <span
                    className="inline-block w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: pain.color }}
                  />
                  {pain.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {response && (
        <div className="animate-fadeIn">
          <div className="px-4 mb-4 flex items-center justify-between">
            <button className="text-sm font-medium" style={{ color: 'var(--text-medium)' }} onClick={handleReset}>
              ← शुरू से
            </button>
            <button
              className="text-sm font-medium flex items-center gap-1"
              style={{ color: 'var(--primary)' }}
              onClick={handleNewResponse}
            >
              <RefreshCw size={14} />
              नई सलाह
            </button>
          </div>

          <div className="injury-response">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selectedBodyPart?.icon}</span>
              <div>
                <h3 className="font-bold">{selectedBodyPart?.name} - {selectedPainType?.name}</h3>
              </div>
            </div>

            <p className="leading-relaxed text-white">{response.text}</p>

            {response.exercises && response.exercises.length > 0 && (
              <div className="mt-6">
                <h4 className="font-bold mb-3 text-white">सुझाए गए व्यायाम:</h4>
                <div className="space-y-3">
                  {response.exercises.map((exId, index) => {
                    const exercise = getExerciseDetails(exId);
                    return (
                      <div
                        key={index}
                        className="bg-white/10 rounded-xl p-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-blue-400">{index + 1}.</span>
                          <span className="font-semibold text-white">{exercise.title}</span>
                        </div>
                        <div className="text-xs mt-1 ml-6" style={{ color: '#a1a1aa' }}>
                          {exercise.duration} - {exercise.description}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="disclaimer mx-4 mt-4">
            <strong>याद रखें:</strong> यह मार्गदर्शन केवल सूचना के उद्देश्यों के लिए है। यदि लक्षण बने रहते हैं, बिगड़ते हैं, या आपके पास चिंताएं हैं, तो कृपया तुरंत स्वास्थ्य पेशेवर से मिलें।
          </div>
        </div>
      )}
    </div>
  );
};

export default InjuryAssistant;
