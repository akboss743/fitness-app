import { ChevronRight } from 'lucide-react';
import { sports } from '../data/exercises';

const Home = ({ onSelectSport }) => {
  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1 className="page-title">GameReady</h1>
        <p className="page-subtitle">अपना खेल चुनें और शुरू करें</p>
      </div>

      <div className="sports-grid">
        {sports.map((sport) => (
          <div
            key={sport.id}
            className="sport-card"
            onClick={() => onSelectSport(sport)}
          >
            <div className="sport-icon">{sport.icon}</div>
            <h3 className="font-semibold text-lg text-white">{sport.name}</h3>
            <p className="text-sm mt-1" style={{ color: '#a1a1aa' }}>
              {sport.id === 'cricket' && 'क्रिकेट'}
              {sport.id === 'football' && 'फुटबॉल'}
              {sport.id === 'badminton' && 'बैडमिंटन'}
              {sport.id === 'running' && 'दौड़ना'}
              {sport.id === 'basketball' && 'बास्केटबॉल'}
              {sport.id === 'tennis' && 'टेनिस'}
            </p>
            <ChevronRight className="mx-auto mt-3" size={24} style={{ color: '#a78bfa' }} />
          </div>
        ))}
      </div>

      <div className="px-6 py-8">
        <div className="glass p-6 text-center">
          <div className="text-4xl mb-3">💪</div>
          <h2 className="font-semibold text-lg text-white mb-2">Injury Assistant</h2>
          <p className="text-sm" style={{ color: '#a1a1aa' }}>चोट की जानकारी के लिए</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
