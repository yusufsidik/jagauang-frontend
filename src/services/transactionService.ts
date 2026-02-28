import api from './api';
import type { Transaction, CreateTransactionDto, UpdateTransactionDto } from '../types';

export const transactionService = {
    // Get all transactions
    getAll: async (): Promise<Transaction[]> => {
        const response = await api.get('/transaction');
        return response.data.data;
    },

    // Get transactions by date
    getByDate: async (date: string): Promise<Transaction[]> => {
        const response = await api.get(`/transaction/date/${date}`);
        return response.data.data;
    },

    // Create transaction
    create: async (data: CreateTransactionDto): Promise<Transaction> => {
        const response = await api.post('/transaction', data);
        return response.data.data;
    },

    // Update transaction
    update: async (id: string, data: UpdateTransactionDto): Promise<Transaction> => {
        const response = await api.put(`/transaction/${id}`, data);
        return response.data.data;
    },

    // Delete transaction
    delete: async (id: string): Promise<void> => {
        await api.delete(`/transaction/${id}`);
    },
};
