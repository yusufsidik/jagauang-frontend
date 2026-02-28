export interface Category {
  _id: string;
  name: string;
  type: 'pemasukan' | 'pengeluaran';
  icon?: string;
  color?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCategoryDto {
  name: string;
  type: 'pemasukan' | 'pengeluaran';
  icon?: string;
  color?: string;
}

export interface UpdateCategoryDto {
  name?: string;
  icon?: string;
  color?: string;
}
