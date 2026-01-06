import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/Button';
import { CATEGORIES } from '../constants';
import { Product, Category } from '../types';

export const AdminPage: React.FC = () => {
  const { products, addProduct, deleteProduct } = useStore();
  
  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category>('clothes');
  const [description, setDescription] = useState('');
  
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      category,
      description: description || 'وصف افتراضي',
      image: `https://picsum.photos/400/500?random=${Date.now()}` // Mock image
    };

    addProduct(newProduct);
    // Reset
    setName('');
    setPrice('');
    setDescription('');
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-ronaq-gold mb-6">لوحة تحكم المسؤول</h2>

      {/* Add Product Form */}
      <div className="bg-white dark:bg-ronaq-darkPaper p-6 rounded-2xl shadow-sm border border-ronaq-gold/20">
        <h3 className="text-xl font-bold mb-4 dark:text-white">إضافة منتج جديد</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="اسم المنتج"
            value={name}
            onChange={e => setName(e.target.value)}
            className="p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none focus:border-ronaq-gold"
          />
          <input
            type="number"
            placeholder="السعر"
            value={price}
            onChange={e => setPrice(e.target.value)}
            className="p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none focus:border-ronaq-gold"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value as Category)}
            className="p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none focus:border-ronaq-gold"
          >
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <input
             type="text"
             placeholder="الوصف"
             value={description}
             onChange={e => setDescription(e.target.value)}
             className="p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600 dark:text-white outline-none focus:border-ronaq-gold"
          />
          <div className="md:col-span-2">
            <Button type="submit" fullWidth>إضافة المنتج</Button>
          </div>
        </form>
      </div>

      {/* Product List Table */}
      <div className="bg-white dark:bg-ronaq-darkPaper rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-ronaq-pink/20 text-ronaq-gold">
              <tr>
                <th className="p-4">الصورة</th>
                <th className="p-4">الاسم</th>
                <th className="p-4">القسم</th>
                <th className="p-4">السعر</th>
                <th className="p-4">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-700">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="p-4">
                    <img src={p.image} alt="" className="w-12 h-12 rounded object-cover" />
                  </td>
                  <td className="p-4 font-medium dark:text-gray-200">{p.name}</td>
                  <td className="p-4 text-gray-500 dark:text-gray-400">
                    {CATEGORIES.find(c => c.id === p.category)?.label}
                  </td>
                  <td className="p-4 font-bold text-ronaq-gold">{p.price}</td>
                  <td className="p-4">
                    <button 
                      onClick={() => deleteProduct(p.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-bold bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-full"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};