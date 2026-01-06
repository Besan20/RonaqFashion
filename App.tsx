import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { AdminPage } from './pages/AdminPage';

// --- Navigation & Layout Component ---
const Layout: React.FC<{ children: React.ReactNode; setView: (v: string) => void; currentView: string }> = ({ children, setView, currentView }) => {
  const { user, logout, cartCount, isDarkMode, toggleTheme } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-ronaq-darkPaper/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('home')}
          >
            <div className="w-10 h-10 bg-ronaq-pink rounded-full flex items-center justify-center text-ronaq-gold">
               {/* Simple silhouette icon */}
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
               </svg>
            </div>
            <span className="text-xl font-bold text-gray-800 dark:text-white">رونق فاشن</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => setView('home')} className={`${currentView === 'home' ? 'text-ronaq-gold font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-ronaq-gold'}`}>الرئيسية</button>
            {user?.role === 'admin' && (
              <button onClick={() => setView('admin')} className={`${currentView === 'admin' ? 'text-ronaq-gold font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-ronaq-gold'}`}>الإدارة</button>
            )}
            
            <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 mx-2"></div>

            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
              {isDarkMode ? '☀️' : '🌙'}
            </button>

            <button 
              onClick={() => setView('cart')} 
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-ronaq-gold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-ronaq-gold text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            <button onClick={logout} className="text-sm text-red-400 hover:text-red-600 font-medium">
              خروج
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-600 dark:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-ronaq-darkPaper border-t dark:border-gray-700 p-4 space-y-4">
             <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="block w-full text-right py-2 text-gray-700 dark:text-white">الرئيسية</button>
             {user?.role === 'admin' && (
                <button onClick={() => { setView('admin'); setIsMenuOpen(false); }} className="block w-full text-right py-2 text-gray-700 dark:text-white">الإدارة</button>
             )}
             <button onClick={() => { setView('cart'); setIsMenuOpen(false); }} className="block w-full text-right py-2 text-gray-700 dark:text-white">
                السلة ({cartCount})
             </button>
             <button onClick={toggleTheme} className="block w-full text-right py-2 text-gray-700 dark:text-white">
               {isDarkMode ? 'وضع النهار' : 'وضع الليل'}
             </button>
             <button onClick={logout} className="block w-full text-right py-2 text-red-500">خروج</button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-ronaq-darkPaper border-t border-gray-100 dark:border-gray-700 mt-auto">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-ronaq-gold font-bold text-lg mb-2">Ronaq Fashion</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">© 2023 جميع الحقوق محفوظة. صمم بكل حب وأناقة.</p>
        </div>
      </footer>
    </div>
  );
};

// --- Main App Wrapper ---
const AppContent: React.FC = () => {
  const { user } = useStore();
  const [view, setView] = useState('home');

  if (!user) {
    return <AuthPage />;
  }

  return (
    <Layout setView={setView} currentView={view}>
      {view === 'home' && <HomePage />}
      {view === 'cart' && <CartPage onCheckout={() => setView('home')} />}
      {view === 'admin' && user.role === 'admin' ? <AdminPage /> : view === 'admin' ? <div className="text-center mt-20">ليس لديك صلاحية الوصول</div> : null}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;