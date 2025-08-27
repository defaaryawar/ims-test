import React from "react";
import { CreditCard } from "lucide-react";
import type { LoanResult } from "../types/loan.types";
import { formatCurrency } from "../utils/loanCalculator";

interface LoanResultsProps {
  result: LoanResult | null;
}

export const LoanResults: React.FC<LoanResultsProps> = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 animate-fadeIn">
      <div className="flex items-center gap-2 mb-6">
        <CreditCard className="text-green-600" size={24} />
        <h3 className="text-xl font-semibold text-gray-800">Hasil Perhitungan</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 transform hover:scale-105 transition-transform">
            <div className="text-sm text-gray-600">Down Payment</div>
            <div className="text-xl font-bold text-gray-800">{formatCurrency(result.dp)}</div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 transform hover:scale-105 transition-transform">
            <div className="text-sm text-gray-600">Pokok Utang</div>
            <div className="text-xl font-bold text-gray-800">
              {formatCurrency(result.pokokUtang)}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 transform hover:scale-105 transition-transform">
            <div className="text-sm text-gray-600">Suku Bunga</div>
            <div className="text-xl font-bold text-blue-600">{result.bunga.toFixed(1)}%</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 transform hover:scale-105 transition-transform">
            <div className="text-sm text-gray-600">Total Bunga</div>
            <div className="text-xl font-bold text-orange-600">
              {formatCurrency(result.bungaAmount)}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white transform hover:scale-105 transition-transform">
            <div className="text-sm opacity-90">Angsuran Per Bulan</div>
            <div className="text-2xl font-bold">{formatCurrency(result.angsuranPerBulan)}</div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 transform hover:scale-105 transition-transform">
            <div className="text-sm text-gray-600">Total Pembayaran</div>
            <div className="text-xl font-bold text-red-600">
              {formatCurrency(result.totalBayar)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
