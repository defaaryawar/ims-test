import React from "react";
import { InterestRateInfo } from "./components/InterestRateInfo";
import { LoanForm } from "./components/LoanForm";
import { LoanResults } from "./components/LoanResults";
import { useLoanCalculator } from "./hooks/useLoanCalculator";

const App: React.FC = () => {
  const { result, isLoading, calculate, reset } = useLoanCalculator();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 animate-fadeIn">
            Kalkulator Kredit Mobil
          </h1>
          <p className="text-gray-600 animate-fadeIn">
            IMS Finance - Simulasi Kredit Avanza Pak Sugus
          </p>
        </header>

        <div className="max-w-6xl mx-auto">
          <InterestRateInfo />
          <LoanForm onCalculate={calculate} onReset={reset} isLoading={isLoading} />
          <LoanResults result={result} />
        </div>

        <footer className="text-center mt-8 text-gray-500">
          <p className="text-sm">Simulasi kredit berdasarkan diagram flowchart IMS Finance</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
