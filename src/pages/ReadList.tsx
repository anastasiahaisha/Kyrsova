import React, { useEffect } from 'react';
import { BookCard } from '../components/BookCard';
import { useBookStore } from '../store/bookStore';
import { useAuthStore } from '../store/authStore';
import { Navigate } from 'react-router-dom';

export const ReadList = () => {
  const { readList, wishlist, loading, error, fetchReadList } = useBookStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      fetchReadList();
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-serif text-3xl font-bold text-sky-950 mb-8">Прочитані книги</h1>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-sky-800 font-medium">Завантаження...</p>
          </div>
        ) : readList.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sky-900/75">Ви ще не додали жодної прочитаної книги.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {readList.map((book) => (
              <BookCard
                key={book.id}
                {...book}
                isWishlisted={wishlist.some((w) => w.id === book.id)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
