import React, { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Heart, BookOpen } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useBookStore } from '../store/bookStore';

export const Profile = () => {
  const { user } = useAuthStore();
  const { wishlist, readList, fetchWishlist, fetchReadList } = useBookStore();

  useEffect(() => {
    if (user) {
      fetchWishlist();
      fetchReadList();
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-serif text-3xl font-bold text-sky-950 mb-8">Мій профіль</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/wishlist"
            className="bg-white p-6 rounded-2xl border border-sky-200 shadow-md hover:shadow-lg hover:border-sky-300 transition-all"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-sky-100 text-sky-700">
                <Heart className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-sky-950">Список бажань</h2>
                <p className="text-sky-800 font-medium">{wishlist.length} книг</p>
              </div>
            </div>
          </Link>

          <Link
            to="/read-list"
            className="bg-white p-6 rounded-2xl border border-sky-200 shadow-md hover:shadow-lg hover:border-sky-300 transition-all"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-sky-100 text-sky-700">
                <BookOpen className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-sky-950">Прочитані книги</h2>
                <p className="text-sky-800 font-medium">{readList.length} книг</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};