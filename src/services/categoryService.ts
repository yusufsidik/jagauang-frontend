import api from './api';
import type { Category, CreateCategoryDto, UpdateCategoryDto } from '../types';
import type { ApiResponse } from '../types/apiResponse';

export const categoryService = {
    // Get all categories
    getAll: async (): Promise<ApiResponse<Category[]>> => {
        const response = await api.get('/category', {
            params: {
                page: 1,
                limit: 100
            }
        });
        return response.data;
    },

    // Get categories by type
    getByType: async (type: 'pemasukan' | 'pengeluaran'): Promise<Category[]> => {
        const response = await api.get(`/category/${type}`);
        return response.data;
    },

    // Create category
    create: async (data: CreateCategoryDto): Promise<Category> => {
        const response = await api.post('/category', data);
        return response.data;
    },

    // Update category
    update: async (id: string, data: UpdateCategoryDto): Promise<Category> => {
        const response = await api.put(`/category/${id}`, data);
        return response.data;
    },

    // Delete category
    delete: async (id: string): Promise<void> => {
        await api.delete(`/category/${id}`);
    },
};
