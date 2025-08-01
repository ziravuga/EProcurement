import React from 'react';
import { FileText, Package, Award, TrendingUp, Calendar, Users } from 'lucide-react';
import StatsCard from './StatsCard';
import { useLanguage } from '../../hooks/useLanguage';
import { mockTenders, mockBids } from '../../data/mockData';

const DashboardView: React.FC = () => {
  const { t } = useLanguage();

  const activeTenders = mockTenders.filter(t => t.status === 'published').length;
  const totalBids = mockBids.length;
  const awardedContracts = mockTenders.filter(t => t.status === 'awarded').length;

  const recentActivity = [
    {
      id: 1,
      type: 'tender',
      title: 'New tender published: Kigali-Musanze Highway',
      time: '2 hours ago',
      status: 'published'
    },
    {
      id: 2,
      type: 'bid',
      title: 'Bid received from RwandaConstruct Ltd',
      time: '4 hours ago',
      status: 'received'
    },
    {
      id: 3,
      type: 'award',
      title: 'Contract awarded for Medical Equipment Supply',
      time: '1 day ago',
      status: 'awarded'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('dashboard')}</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title={t('total-tenders')}
          value={mockTenders.length}
          icon={FileText}
          color="bg-blue-500"
          trend={{ value: 12, direction: 'up' }}
        />
        <StatsCard
          title={t('active-tenders')}
          value={activeTenders}
          icon={TrendingUp}
          color="bg-green-500"
          trend={{ value: 8, direction: 'up' }}
        />
        <StatsCard
          title={t('total-bids')}
          value={totalBids}
          icon={Package}
          color="bg-orange-500"
          trend={{ value: 5, direction: 'down' }}
        />
        <StatsCard
          title={t('awarded-contracts')}
          value={awardedContracts}
          icon={Award}
          color="bg-purple-500"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'published' ? 'bg-blue-500' :
                  activity.status === 'received' ? 'bg-orange-500' :
                  'bg-green-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">{t('create-tender')}</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <Users className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-900">Manage Suppliers</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <Award className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Review Bids</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;