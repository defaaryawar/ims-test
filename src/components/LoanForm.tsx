import React, { useState } from "react";
import { Calculator, Car } from "lucide-react";
import { formatCurrency } from "../utils/loanCalculator";

interface LoanFormProps {
  onCalculate: (hargaMobil: number, dpPersentase: number, jangkaWaktu: number) => void;
  onReset: () => void;
  isLoading: boolean;
}

export const LoanForm: React.FC<LoanFormProps> = ({ onCalculate, onReset, isLoading }) => {
  const [hargaMobil, setHargaMobil] = useState<number>(240000000);
  const [dpPersentase, setDpPersentase] = useState<number>(20);
  const [jangkaWaktu, setJangkaWaktu] = useState<number>(18);

  const handleSubmit = (): void => {
    onCalculate(hargaMobil, dpPersentase, jangkaWaktu);
  };

  const handleInputChange = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: string
  ): void => {
    const numValue = Number(value);
    if (!isNaN(numValue)) {
      setter(numValue);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Car className="text-blue-600" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">Data Kredit Mobil</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Harga Mobil</label>
          <input
            type="number"
            value={hargaMobil}
            onChange={(e) => handleInputChange(setHargaMobil, e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
            placeholder="240000000"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">{formatCurrency(hargaMobil)}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Down Payment (%)</label>
          <input
            type="number"
            value={dpPersentase}
            onChange={(e) => handleInputChange(setDpPersentase, e.target.value)}
            min="1"
            max="100"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
            placeholder="20"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            {formatCurrency(hargaMobil * (dpPersentase / 100))}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jangka Waktu (Bulan)
          </label>
          <input
            type="number"
            value={jangkaWaktu}
            onChange={(e) => handleInputChange(setJangkaWaktu, e.target.value)}
            min="1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
            placeholder="18"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">{jangkaWaktu} bulan</p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          <Calculator size={20} className={isLoading ? "animate-spin" : ""} />
          {isLoading ? "Menghitung..." : "Hitung Angsuran"}
        </button>
        <button
          onClick={onReset}
          disabled={isLoading}
          className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
