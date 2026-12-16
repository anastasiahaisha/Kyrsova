import React from 'react';
import { Heart, BookOpen } from 'lucide-react';
import { useBookStore } from '../store/bookStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { Book } from '../types/supabase';

interface BookCardProps extends Book {
  isWishlisted: boolean;
  isRead?: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({
  id,
  title,
  author,
  cover,
  description,
  isWishlisted,
}) => {
  const {
    readList,
    addToReadList,
    removeFromReadList,
    addToWishlist,
    removeFromWishlist,
    setSelectedBook,
  } = useBookStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const isBookInReadList = readList.some((book) => book.id === id);

  const toggleReadStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    if (isBookInReadList) {
      removeFromReadList(id);
    } else {
      addToReadList({ id, title, author, cover, description });
    }
  };

  const toggleWishlistStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    if (isWishlisted) {
      removeFromWishlist(id);
    } else {
      addToWishlist({ id, title, author, cover, description });
    }
  };

  const handleCardClick = () => {
    setSelectedBook({ id, title, author, cover, description });
    navigate(`/book/${id}`);
  };

  const truncatedDescription =
    description.length > 100 ? `${description.slice(0, 100)}...` : description;

  return (
    <div
      onClick={handleCardClick}
      className="bg-white rounded-2xl border border-sky-200 shadow-md overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-sky-300 cursor-pointer"
    >
      <img src={cover} alt={title} className="w-full h-64 object-cover bg-sky-100" />
      <div className="p-5">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h2 className="font-serif text-lg font-bold text-sky-950 leading-snug">{title}</h2>
            <p className="text-sm font-medium text-sky-800 mt-0.5">{author}</p>
          </div>
          {user && (
            <div className="flex space-x-1 flex-shrink-0">
              <button
                onClick={toggleWishlistStatus}
                className={`p-2 rounded-full transition-colors ${
                  isWishlisted
                    ? 'text-sky-700 bg-sky-100 hover:text-sky-800'
                    : 'text-slate-400 hover:text-sky-700 hover:bg-sky-100'
                }`}
              >
                <Heart
                  className="h-5 w-5"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>
              <button
                onClick={toggleReadStatus}
                className={`p-2 rounded-full transition-colors ${
                  isBookInReadList
                    ? 'text-sky-700 bg-sky-100 hover:text-sky-800'
                    : 'text-slate-400 hover:text-sky-700 hover:bg-sky-100'
                }`}
              >
                <BookOpen
                  className="h-5 w-5"
                  fill={isBookInReadList ? 'currentColor' : 'none'}
                />
              </button>
            </div>
          )}
        </div>
        <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{truncatedDescription}</p>
      </div>
    </div>
  );
};
