import { Link, useLocation } from 'react-router-dom';
import { Library, Heart, LogIn, LogOut, User, BookOpen } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Navbar = () => {
  const { user, signOut } = useAuthStore();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-sky-800/95 backdrop-blur-md border-b border-sky-700 shadow-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="p-2 rounded-xl bg-sky-700 text-sky-100 group-hover:bg-sky-600 transition-colors">
                <Library className="h-6 w-6" aria-label="Логотип Бібліотеки" />
              </div>
              <span className="font-serif text-xl font-bold text-white">Бібліотека</span>
            </Link>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    isActive('/profile')
                      ? 'text-white bg-sky-700 font-semibold'
                      : 'text-sky-100 hover:text-white hover:bg-sky-700/60'
                  }`}
                  aria-label="Профіль"
                >
                  <User className="h-5 w-5" />
                  <span>Профіль</span>
                </Link>
                <Link
                  to="/wishlist"
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    isActive('/wishlist')
                      ? 'text-white bg-sky-700 font-semibold'
                      : 'text-sky-100 hover:text-white hover:bg-sky-700/60'
                  }`}
                  aria-label="Список бажань"
                >
                  <Heart className="h-5 w-5" />
                  <span>Список бажань</span>
                </Link>
                <Link
                  to="/read-list"
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    isActive('/read-list')
                      ? 'text-white bg-sky-700 font-semibold'
                      : 'text-sky-100 hover:text-white hover:bg-sky-700/60'
                  }`}
                  aria-label="Прочитані книги"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>Прочитані</span>
                </Link>
                <button
                  onClick={signOut}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sky-100 hover:text-white hover:bg-sky-700/60 transition-colors"
                  aria-label="Вийти"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Вийти</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg transition-colors ${
                  isActive('/login')
                    ? 'text-white bg-sky-700 font-semibold'
                    : 'text-sky-100 hover:text-white hover:bg-sky-700/60'
                }`}
                aria-label="Увійти"
              >
                <LogIn className="h-5 w-5" />
                <span>Увійти</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
