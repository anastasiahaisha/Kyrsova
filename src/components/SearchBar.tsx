import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useBookStore } from '../store/bookStore';
export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const searchBooks = useBookStore((state) => state.searchBooks);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchBooks(query);
  };
  return (
    <form onSubmit={handleSearch} className="max-w-2xl mx-auto mt-8 mb-12">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Знайди книгу за назвою або автором..."
          className="w-full px-4 py-3.5 pl-12 pr-28 text-slate-900 bg-white border border-sky-300 rounded-2xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 transition-shadow"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-600 h-5 w-5" />
        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 px-5 py-2 bg-sky-700 text-white font-medium rounded-xl hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-600 shadow-sm transition-colors"
        >
          Пошук
        </button>
      </div>
    </form>
  );
};