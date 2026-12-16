import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { ErrorAlert } from '../components/ErrorAlert';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const { signIn, signUp, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    let isSuccess = false;

    if (isSignUp) {
      isSuccess = await signUp(email, password); 
    } else {
      isSuccess = await signIn(email, password); 
    }

    if (isSuccess) {
      navigate('/'); 
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="mx-auto w-fit p-3.5 rounded-2xl bg-sky-700 text-white shadow-md">
          <LogIn className="h-9 w-9" />
        </div>
        <h2 className="mt-5 font-serif text-center text-3xl font-bold text-sky-950">
          {isSignUp ? 'Створіть свій обліковий запис' : 'Увійдіть до свого облікового запису'}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 border border-sky-200 shadow-lg sm:rounded-2xl sm:px-10">
          {error && <ErrorAlert message={error} onClose={clearError} />}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-sky-950 mb-1.5">
                Адреса електронної пошти
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-3.5 py-2.5 border border-sky-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 sm:text-sm"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-sky-950 mb-1.5">
                Пароль
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none block w-full px-3.5 py-2.5 border border-sky-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 sm:text-sm"
                disabled={loading}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-600 transition-colors ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading ? 'Обробка...' : isSignUp ? 'Зареєструватися' : 'Увійти'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <button
              onClick={() => {
                clearError();
                setIsSignUp(!isSignUp);
              }}
              className="w-full text-center text-sm font-medium text-sky-700 hover:text-sky-900"
              disabled={loading}
            >
              {isSignUp
                ? 'Вже маєте обліковий запис? Увійти'
                : "Не маєте облікового запису? Зареєструватися"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
