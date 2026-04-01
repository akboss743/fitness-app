import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import SportExercises from './pages/SportExercises';
import ExerciseList from './pages/ExerciseList';
import ExerciseDetail from './components/ExerciseDetail';
import InjuryAssistant from './pages/InjuryAssistant';
import Profile from './pages/Profile';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [navTab, setNavTab] = useState('home');

  const handleSelectSport = (sport) => {
    setSelectedSport(sport);
    setCurrentView('sportExercises');
  };

  const handleSelectMode = (mode) => {
    if (selectedSport) {
      setSelectedMode(mode);
      setCurrentView('exerciseList');
    }
  };

  const handleSelectExercise = (exercise) => {
    if (typeof exercise === 'object' && exercise.steps) {
      setSelectedExercise(exercise);
      setCurrentView('exerciseDetail');
    } else {
      handleSelectMode(exercise);
    }
  };

  const handleBack = () => {
    switch (currentView) {
      case 'sportExercises':
        setCurrentView('home');
        setSelectedSport(null);
        break;
      case 'exerciseList':
        setCurrentView('sportExercises');
        setSelectedMode(null);
        break;
      case 'exerciseDetail':
        setCurrentView('exerciseList');
        setSelectedExercise(null);
        break;
      case 'injury':
        setCurrentView('home');
        break;
      case 'profile':
        setCurrentView('home');
        break;
      default:
        setCurrentView('home');
    }
  };

  const handleNavTabChange = (tab) => {
    setNavTab(tab);
    if (tab === 'home') {
      setCurrentView('home');
      setSelectedSport(null);
      setSelectedMode(null);
      setSelectedExercise(null);
    } else if (tab === 'injury') {
      setCurrentView('injury');
    } else if (tab === 'profile') {
      setCurrentView('profile');
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <Home
            onSelectSport={handleSelectSport}
          />
        );
      case 'sportExercises':
        return (
          <SportExercises
            sport={selectedSport}
            onBack={handleBack}
            onSelectMode={handleSelectMode}
          />
        );
      case 'exerciseList':
        return (
          <ExerciseList
            sport={selectedSport}
            mode={selectedMode}
            onBack={handleBack}
            onSelectExercise={handleSelectExercise}
          />
        );
      case 'exerciseDetail':
        return (
          <ExerciseDetail
            exercise={selectedExercise}
            sportName={selectedSport?.name}
            mode={selectedMode}
            onBack={handleBack}
          />
        );
      case 'injury':
        return <InjuryAssistant onBack={handleBack} />;
      case 'profile':
        return <Profile onBack={handleBack} />;
      default:
        return <Home onSelectSport={handleSelectSport} />;
    }
  };

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)'
    }}>
      <div className="max-w-md mx-auto">
        {renderView()}
        <Navigation activeTab={navTab} onTabChange={handleNavTabChange} />
      </div>
    </div>
  );
}

export default App;
