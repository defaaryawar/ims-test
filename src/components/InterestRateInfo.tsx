import React from 'react';
import { DollarSign } from 'lucide-react';

export const InterestRateInfo: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="text-blue-600" size={24} />
        <h3 className="text-lg font-semibold text-gray-800">Suku Bunga IMS Finance</h3>
      </div>
      
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-blue-100 transform hover:scale-105 transition-transform">
          <div className="text-2xl font-bold text-green-600">12%</div>
          <div className="text-sm text-gray-600">≤ 12 bulan</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-blue-100 transform hover:scale-105 transition-transform">
          <div className="text-2xl font-bold text-yellow-600">14%</div>
          <div className="text-sm text-gray-600">13-24 bulan</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-blue-100 transform hover:scale-105 transition-transform">
          <div className="text-2xl font-bold text-red-600">16.5%</div>
          <div className="text-sm text-gray-600">24 bulan</div>
        </div>
      </div>
    </div>
  );
};

