import React, { useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { BookCard } from '../components/BookCard';
import { useBookStore } from '../store/bookStore';
import { useAuthStore } from '../store/authStore';
import { ErrorAlert } from '../components/ErrorAlert';
export const Home = () => {
  const { books, wishlist, loading, error, clearError, fetchWishlist, fetchReadList } = useBookStore();
  const user = useAuthStore((state) => state.user);
  useEffect(() => {
    if (user) {
      fetchWishlist();
      fetchReadList();
    }
  }, [user, fetchWishlist, fetchReadList]);
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-center text-sky-950 mb-4 tracking-tight">
          Знайдіть для себе наступну улюблену книгу!
        </h1>
        <p className="text-center text-sky-900/80 text-base sm:text-lg max-w-2xl mx-auto mb-8">
          Шукайте в нашій великій колекції книг і створюйте свій особистий список прочитаних книг та список бажань
        </p>
        <SearchBar />
        {error && <ErrorAlert message={error} onClose={clearError} />}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-sky-800 font-medium">Шукаємо...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sky-900/70">Поринь у чудовий світ книжок!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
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