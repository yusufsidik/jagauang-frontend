export interface Transaction {
  _id: string;
  date: string;
  sub_total: number;
  category: {
    _id: string
    name: string
    type: 'pemasukan' | 'pengeluaran'
  }
  information?: string;
}

export interface TransactionByDate {
  date: string;
  transactions: Transaction[];
}

export interface CreateTransactionDto {
  date: string;
  category: string;
  sub_total: number;
  information?: string;
}

export interface UpdateTransactionDto {
  _id: string;
  date: string;
  category: string;
  sub_total: number;
  information?: string;
}

export interface TransactionStats {
  totalPemasukan: number;
  totalPengeluaran: number;
  balance: number;
}
