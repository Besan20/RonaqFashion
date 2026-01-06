import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/Button';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

export const HomePage: React.FC = () => {
  const { products, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('clothes');

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Section - The "Pink Box" updated with Fashion Background */}
      <div 
        className="relative rounded-3xl overflow-hidden shadow-2xl p-8 md:p-16 text-center h-[500px] flex items-center justify-center bg-cover bg-center bg-no-repeat transition-all duration-500"
        style={{ 
          // High-quality fashion-themed background image
          backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        {/* Dark/Pink Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-ronaq-pink/90 via-ronaq-pink/60 to-transparent dark:from-black/90 dark:via-black/60 dark:to-black/30 mix-blend-multiply"></div>
        
        {/* Additional minimal dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative z-10 max-w-3xl mx-auto backdrop-blur-md bg-white/30 dark:bg-black/40 p-10 rounded-3xl border border-white/40 shadow-xl animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg font-sans">
            اكتشفي جمالك مع رونق
          </h2>
          <p className="text-white text-xl md:text-2xl mb-8 font-medium drop-shadow-md leading-relaxed">
            أحدث صيحات الموضة النسائية، ومستحضرات التجميل الفاخرة، والعطور التي تأسر الحواس.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setActiveCategory('clothes')} className="text-lg px-8 py-3 bg-ronaq-gold hover:bg-white hover:text-ronaq-gold border-2 border-transparent hover:border-white transition-all shadow-xl">
              تسوقي الآن
            </Button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center flex-wrap gap-4 sticky top-20 z-20 py-4 bg-gray-50/90 dark:bg-ronaq-dark/90 backdrop-blur-lg transition-all rounded-xl">
        <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full transition-all border-2 font-medium ${
              activeCategory === 'all'
              ? 'bg-gray-800 border-gray-800 text-white shadow-lg scale-105'
              : 'border-gray-300 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-gray-300 dark:border-gray-600'
            }`}
          >
            الكل
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-6 py-2 rounded-full transition-all border-2 font-medium ${
              activeCategory === cat.id
              ? 'bg-ronaq-gold border-ronaq-gold text-white shadow-lg scale-105'
              : 'border-gray-300 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-gray-300 dark:border-gray-600'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {filteredProducts.map(product => (
          <div 
            key={product.id} 
            className="group bg-white dark:bg-ronaq-darkPaper rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-ronaq-pink/50 dark:hover:border-ronaq-gold/30 flex flex-col h-full"
          >
            {/* Product Image Wrapper */}
            <div className="relative overflow-hidden h-72">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Quick Action Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                 {/* Decorative overlay content could go here */}
              </div>
            </div>

            {/* Product Details */}
            <div className="p-5 flex flex-col flex-grow text-center">
              <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white group-hover:text-ronaq-gold transition-colors">
                {product.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                <span className="font-bold text-xl text-ronaq-gold">
                  {product.price} <span className="text-sm">ر.س</span>
                </span>
                
                <Button 
                  onClick={() => addToCart(product)} 
                  variant="outline" 
                  className="!py-1 !px-4 text-sm hover:!bg-ronaq-pink hover:!border-ronaq-pink hover:!text-ronaq-gold"
                >
                  إضافة للسلة
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          لا توجد منتجات في هذا القسم حالياً.
        </div>
      )}
    </div>
  );
};