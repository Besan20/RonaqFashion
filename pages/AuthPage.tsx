import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/Button';
import { Role } from '../types';

export const AuthPage: React.FC = () => {
  const { login } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form States
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      // Mock Login Validation
      if (email && password) {
        // Special logic for admin demo
        const role: Role = email.includes('admin') ? 'admin' : 'user';
        const displayUser = username || email.split('@')[0];
        login(displayUser, email, role);
      } else {
        setError('يرجى ملء جميع الحقول');
      }
    } else {
      // Registration
      if (password !== confirmPassword) {
        setError('كلمات المرور غير متطابقة');
        return;
      }
      if (email && password && username) {
         login(username, email, 'user');
      } else {
        setError('يرجى ملء جميع الحقول');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ronaq-pink/20 dark:bg-ronaq-dark p-4">
      <div className="bg-white dark:bg-ronaq-darkPaper rounded-3xl shadow-2xl overflow-hidden w-full max-w-md border border-white/50 dark:border-gray-700">
        
        {/* Header Image/Logo Area */}
        <div className="bg-ronaq-pink h-32 flex items-center justify-center">
             <h1 className="text-4xl font-bold text-ronaq-gold drop-shadow-sm font-sans">رونق فاشن</h1>
        </div>

        {/* Tabs */}
        <div className="flex border-b dark:border-gray-700">
          <button 
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-4 font-bold transition-colors ${isLogin ? 'text-ronaq-gold border-b-2 border-ronaq-gold bg-pink-50 dark:bg-gray-800' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'}`}
          >
            تسجيل الدخول
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-4 font-bold transition-colors ${!isLogin ? 'text-ronaq-gold border-b-2 border-ronaq-gold bg-pink-50 dark:bg-gray-800' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'}`}
          >
            إنشاء حساب
          </button>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">اسم المستخدم</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-ronaq-gold focus:ring-1 focus:ring-ronaq-gold outline-none transition-all"
                  placeholder="أدخل اسمك"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">البريد الإلكتروني</label>
              <input 
                type="text" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-ronaq-gold focus:ring-1 focus:ring-ronaq-gold outline-none transition-all"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">كلمة المرور</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-ronaq-gold focus:ring-1 focus:ring-ronaq-gold outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">تأكيد كلمة المرور</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-ronaq-gold focus:ring-1 focus:ring-ronaq-gold outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            )}

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</p>}

            <Button type="submit" fullWidth className="mt-6">
              {isLogin ? 'دخول' : 'تسجيل'}
            </Button>
          </form>

          {isLogin && (
            <div className="mt-4 text-center text-xs text-gray-400">
              <p>للتجربة كمسؤول (Admin): استخدم بريداً يحتوي على "admin"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};