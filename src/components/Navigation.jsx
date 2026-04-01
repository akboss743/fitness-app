import { Home, Bell, User } from 'lucide-react';

const Navigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'notification', name: 'Notification', icon: Bell },
    { id: 'profile', name: 'Profile', icon: User },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <div
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <Icon size={24} />
            <span>{tab.name}</span>
          </div>
        );
      })}
    </nav>
  );
};

export default Navigation;
