import React from 'react';
import { Calendar, DollarSign, Building2, Eye, FileText } from 'lucide-react';
import { Tender } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';

interface TenderCardProps {
  tender: Tender;
  onViewDetails: (tender: Tender) => void;
}

const TenderCard: React.FC<TenderCardProps> = ({ tender, onViewDetails }) => {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      case 'awarded': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{tender.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{tender.reference}</p>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(tender.status)}`}>
              {t(tender.status)}
            </span>
          </div>
        </div>

        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{tender.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Building2 className="w-4 h-4 mr-2" />
            <span>{tender.organization}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="w-4 h-4 mr-2" />
            <span>{formatCurrency(tender.estimatedValue, tender.currency)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Closes: {tender.closingDate.toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-500">
            <FileText className="w-4 h-4 mr-1" />
            <span>{tender.documents.length} documents</span>
          </div>
          <button
            onClick={() => onViewDetails(tender)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>{t('view-details')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TenderCard;