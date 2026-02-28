import { useState, useEffect } from 'react';
import type { Category, CreateCategoryDto, UpdateCategoryDto } from '../types';
import { categoryService } from '../services/categoryService';
import toast from 'react-hot-toast';


export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getAll();
      setCategories(data.data);
      setError(null);
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Failed to fetch categories');
      toast.error('Gagal memuat kategori');
    } finally {
      setLoading(false);
    }
  };

  const createCategory = async (data: CreateCategoryDto) => {
    try {
      const newCategory = await categoryService.create(data);
      setCategories([...categories, newCategory]);
      toast.success('Kategori berhasil ditambahkan');
      return newCategory;
    } catch (err) {
      toast.error('Gagal menambahkan kategori');
      throw err;
    }
  };

  const updateCategory = async (id: string, data: UpdateCategoryDto) => {
    try {
      const updatedCategory = await categoryService.update(id, data);
      setCategories(categories.map(cat => cat._id === id ? updatedCategory : cat));
      toast.success('Kategori berhasil diperbarui');
      return updatedCategory;
    } catch (err) {
      toast.error('Gagal memperbarui kategori');
      throw err;
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await categoryService.delete(id);
      setCategories(categories.filter(cat => cat._id !== id));
      toast.success('Kategori berhasil dihapus');
    } catch (err) {
      toast.error('Gagal menghapus kategori');
      throw err;
    }
  };

  const getCategoriesByType = (type: 'pemasukan' | 'pengeluaran') => {
    return categories.filter(cat => cat.type === type);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoriesByType,
  };
};
