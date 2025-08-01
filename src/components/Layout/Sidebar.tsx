import React from 'react';
import { BarChart3, FileText, Package, Bell, User, Settings } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const menuItems = [
    { id: 'dashboard', label: t('dashboard'), icon: BarChart3, roles: ['admin', 'controller'] },
    { id: 'tenders', label: t('tenders'), icon: FileText, roles: ['admin', 'supplier', 'citizen', 'controller'] },
    { id: 'bids', label: t('bids'), icon: Package, roles: ['admin', 'supplier', 'controller'] },
    { id: 'notifications', label: t('notifications'), icon: Bell, roles: ['admin', 'supplier', 'controller'] },
    { id: 'profile', label: t('profile'), icon: User, roles: ['admin', 'supplier', 'citizen', 'controller'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['admin'] }
  ];

  const visibleItems = menuItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full">
      <nav className="p-4 space-y-2">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;