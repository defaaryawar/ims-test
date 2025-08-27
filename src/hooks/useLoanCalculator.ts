import { useState } from 'react';
import type { LoanResult } from '../types/loan.types';
import { calculateLoan } from '../utils/loanCalculator';

interface UseLoanCalculatorReturn {
    result: LoanResult | null;
    isLoading: boolean;
    calculate: (hargaMobil: number, dpPersentase: number, jangkaWaktu: number) => Promise<void>;
    reset: () => void;
}

export const useLoanCalculator = (): UseLoanCalculatorReturn => {
    const [result, setResult] = useState<LoanResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const calculate = async (
        hargaMobil: number,
        dpPersentase: number,
        jangkaWaktu: number
    ): Promise<void> => {
        setIsLoading(true);

        // Simulasi loading untuk UX yang lebih baik
        setTimeout(() => {
            const calculation = calculateLoan(hargaMobil, dpPersentase, jangkaWaktu);
            setResult(calculation);
            setIsLoading(false);
        }, 500);
    };

    const reset = (): void => {
        setResult(null);
        setIsLoading(false);
    };

    return { result, isLoading, calculate, reset };
};
