import React from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/Button';

export const CartPage: React.FC<{ onCheckout: () => void }> = ({ onCheckout }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400 mb-4">سلة التسوق فارغة</h2>
        <p className="text-gray-500 mb-8">ابدئي رحلة التسوق وأضيفي لمسة من الرونق لحياتك.</p>
        <Button onClick={onCheckout}>تصفح المنتجات</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-ronaq-darkPaper rounded-3xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700">
      <div className="bg-ronaq-pink/30 p-6 border-b dark:border-gray-700">
        <h2 className="text-2xl font-bold text-ronaq-gold">سلة مشترياتك</h2>
      </div>

      <div className="divide-y dark:divide-gray-700">
        {cart.map(item => (
          <div key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-4">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
            
            <div className="flex-1 text-center sm:text-right">
              <h3 className="font-bold text-lg dark:text-white">{item.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{item.price} ر.س</p>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-full px-4 py-1">
              <button 
                onClick={() => updateQuantity(item.id, -1)}
                className="text-gray-500 hover:text-ronaq-gold text-xl font-bold w-6"
              >−</button>
              <span className="font-medium w-6 text-center dark:text-white">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, 1)}
                className="text-gray-500 hover:text-ronaq-gold text-xl font-bold w-6"
              >+</button>
            </div>

            <div className="text-ronaq-gold font-bold w-24 text-center">
              {item.price * item.quantity} ر.س
            </div>

            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-red-400 hover:text-red-600 transition-colors p-2"
              title="حذف"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-8 flex flex-col items-end gap-4">
        <div className="flex justify-between w-full sm:w-1/2 text-lg">
          <span className="text-gray-600 dark:text-gray-400">الإجمالي:</span>
          <span className="font-bold text-2xl text-ronaq-gold">{cartTotal} ر.س</span>
        </div>
        <div className="flex gap-4 w-full sm:w-auto mt-4">
           <Button variant="danger" onClick={clearCart}>إفراغ السلة</Button>
           <Button onClick={() => alert('تم إرسال الطلب بنجاح!')}>إتمام الشراء</Button>
        </div>
      </div>
    </div>
  );
};