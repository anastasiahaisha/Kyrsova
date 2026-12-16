import { useNavigate, Navigate } from 'react-router-dom';
import { Heart, BookOpen, ArrowLeft } from 'lucide-react';
import { useBookStore } from '../store/bookStore';
import { useAuthStore } from '../store/authStore';
import { ErrorAlert } from '../components/ErrorAlert';
export const BookDetails = () => {
  const navigate = useNavigate();
  const { selectedBook, wishlist, readList, error, clearError, addToWishlist, removeFromWishlist, addToReadList, removeFromReadList } = useBookStore();
  const { user } = useAuthStore();
  if (!selectedBook) {
    return <Navigate to="/" replace />;
  }
  const isWishlisted = wishlist.some(book => book.id === selectedBook.id);
  const isRead = readList.some(book => book.id === selectedBook.id);
  const handleWishlist = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (isWishlisted) {
      removeFromWishlist(selectedBook.id);
    } else {
      addToWishlist(selectedBook);
    }
  };
  const handleReadList = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (isRead) {
      removeFromReadList(selectedBook.id);
    } else {
      addToReadList(selectedBook);
    }
  };
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-sky-800 hover:text-sky-950 mb-8 transition-colors font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Назад</span>
        </button>
        {error && <ErrorAlert message={error} onClose={clearError} />}
        <div className="bg-white rounded-2xl border border-sky-200 shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0 bg-sky-100">
              <img
                className="h-96 w-full object-cover md:w-96"
                src={selectedBook.cover || '/placeholder-image.png'}
                alt={selectedBook.title || 'Book cover'}
              />
            </div>
            <div className="p-8 flex-1">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-bold text-sky-950 mb-2">
                    {selectedBook.title}
                  </h1>
                  <p className="text-lg font-medium text-sky-800 mb-4">{selectedBook.author}</p>
                </div>
                {user && (
                  <div className="flex space-x-2">
                    <button
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                      onClick={handleWishlist}
                      className={`p-2.5 rounded-full transition-colors ${
                        isWishlisted
                          ? 'text-sky-700 bg-sky-100 hover:text-sky-800'
                          : 'text-slate-400 hover:text-sky-700 hover:bg-sky-100'
                      }`}
                    >
                      <Heart className="h-6 w-6" fill={isWishlisted ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      aria-label={isRead ? 'Remove from read list' : 'Add to read list'}
                      onClick={handleReadList}
                      className={`p-2.5 rounded-full transition-colors ${
                        isRead
                          ? 'text-sky-700 bg-sky-100 hover:text-sky-800'
                          : 'text-slate-400 hover:text-sky-700 hover:bg-sky-100'
                      }`}
                    >
                      <BookOpen className="h-6 w-6" fill={isRead ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-slate-600 leading-relaxed">{selectedBook.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};