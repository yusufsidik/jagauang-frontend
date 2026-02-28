import { useState, useEffect } from 'react';
import type { Transaction, CreateTransactionDto, UpdateTransactionDto, TransactionStats } from '../types';
import { transactionService } from '../services/transactionService';
import toast from 'react-hot-toast';

export const useTransactions = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTransactions = async (date: string) => {
        try {
            setLoading(true);
            const data = await transactionService.getByDate(date);
            setTransactions(data);
            console.log(data)
            setError(null);
        } catch (err) {
            const error = err as Error
            setError(error.message || 'Failed to fetch transactions');
            toast.error('Gagal memuat transaksi');
        } finally {
            setLoading(false);
        }
    };

    const createTransaction = async (data: CreateTransactionDto) => {
        try {
            const newTransaction = await transactionService.create(data);
            setTransactions([newTransaction, ...transactions]);
            toast.success('Transaksi berhasil ditambahkan');
            return newTransaction;
        } catch (err) {
            toast.error('Gagal menambahkan transaksi');
            throw err;
        }
    };

    const updateTransaction = async (id: string, data: UpdateTransactionDto) => {
        try {
            const updatedTransaction = await transactionService.update(id, data);
            setTransactions(transactions.map(trx => trx._id === id ? updatedTransaction : trx));
            toast.success('Transaksi berhasil diperbarui');
            return updatedTransaction;
        } catch (err) {
            toast.error('Gagal memperbarui transaksi');
            throw err;
        }
    };

    const deleteTransaction = async (id: string) => {
        try {
            await transactionService.delete(id);
            setTransactions(transactions.filter(trx => trx._id !== id));
            toast.success('Transaksi berhasil dihapus');
        } catch (err) {
            toast.error('Gagal menghapus transaksi');
            throw err;
        }
    };

    const getStats = (): TransactionStats => {
        const totalPemasukan = transactions
            .filter(t => t.category.type === 'pemasukan')
            .reduce((sum, t) => sum + t.sub_total, 0);

        const totalPengeluaran = transactions
            .filter(t => t.category.type === 'pengeluaran')
            .reduce((sum, t) => sum + t.sub_total, 0);

        return {
            totalPemasukan,
            totalPengeluaran,
            balance: totalPemasukan - totalPengeluaran,
        };
    };

    useEffect(() => {
        fetchTransactions(new Date().toISOString().split('T')[0]);
    }, []);

    return {
        transactions,
        loading,
        error,
        fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction,
        getStats,
    };
};
