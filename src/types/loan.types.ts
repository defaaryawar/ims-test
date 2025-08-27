
export interface LoanResult {
    dp: number;
    pokokUtang: number;
    bunga: number;
    bungaAmount: number;
    angsuranPerBulan: number;
    totalBayar: number;
}

export interface LoanInput {
    hargaMobil: number;
    dpPersentase: number;
    jangkaWaktu: number;
}