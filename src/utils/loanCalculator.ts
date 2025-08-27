import type { LoanResult } from "../types/loan.types";

export const calculateLoan = (
    hargaMobil: number,
    dpPersentase: number,
    jangkaWaktu: number
): LoanResult => {
    const dp = hargaMobil * (dpPersentase / 100);
    const pokokUtang = hargaMobil - dp;

    let bunga = 0;
    if (jangkaWaktu <= 12) {
        bunga = 0.12; // 12%
    } else if (jangkaWaktu > 12 && jangkaWaktu <= 24) {
        bunga = 0.14; // 14%
    } else if (jangkaWaktu > 24) {
        bunga = 0.165; // 16.5%
    }

    const bungaAmount = pokokUtang * bunga;
    const angsuranPerBulan = (pokokUtang + bungaAmount) / jangkaWaktu;

    return {
        dp,
        pokokUtang,
        bunga: bunga * 100,
        bungaAmount,
        angsuranPerBulan,
        totalBayar: dp + pokokUtang + bungaAmount
    };
};

export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(value);
};