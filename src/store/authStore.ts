import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { AuthState } from '../types/supabase';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  setUser: (user) => set({ user }),
  signIn: async (email, password) => {
    try {
      set({ loading: true, error: null });
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      set({ user: data.user, error: null });
      return true; 
    } catch (error) {
      const msg = (error as Error).message || "";
      const errorMessage = msg.includes("Invalid login credentials")
        ? "Неправильна електронна пошта або пароль"
        : msg.includes("Email not confirmed")
          ? "Електронну пошту ще не підтверджено. Перевірте лист на пошті або вимкніть Confirm email у Supabase."
          : "Сталася невідома помилка. Спробуйте пізніше.";
      set({ error: errorMessage });
      return false; 
    } finally {
      set({ loading: false });
    }
  },
  
  signUp: async (email, password) => {
  try {
    set({ loading: true, error: null });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) throw error;

    if (!data.session) {
      set({
        user: null,
        error:
          "Акаунт створено, але в Supabase увімкнено підтвердження пошти (Confirm email). Перевірте пошту або вимкніть Confirm email у Supabase → Authentication → Providers → Email.",
      });
      return false;
    }

    set({ user: data.user, error: null });
    return true; 
  } catch (error) {
    const msg = (error as Error).message || "";
    const errorMessage = msg.includes("already registered")
      ? "Користувач із такою електронною поштою вже зареєстрований."
      : msg.includes("at least 6 characters")
        ? "Пароль має містити щонайменше 6 символів."
        : msg.includes("disabled")
          ? "Реєстрація по email вимкнена в налаштуваннях Supabase."
          : msg.toLowerCase().includes("rate limit")
            ? "Supabase заблокував реєстрацію через ліміт листів підтвердження (2 на годину). Вимкніть Confirm email у Supabase → Authentication → Sign In / Providers → Email."
            : `Помилка реєстрації: ${msg || "спробуйте пізніше."}`;
    set({ error: errorMessage });
    return false; 
  } finally {
    set({ loading: false });
  }
},

  
  signOut: async () => {
    try {
      set({ loading: true, error: null });
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null, error: null });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  clearError: () => set({ error: null }),
}));
