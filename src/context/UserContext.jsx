// src/context/UserContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getInitialUser = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data?.session?.user ?? null);
      setLoading(false);
    };

    getInitialUser();

    // Подписка на изменение сессии
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // 🔹 Регистрация нового пользователя
  const signUp = async (email, password, name) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name }, // сохраняем имя в user_metadata
        },
      });

      if (error) throw error;

      // если нужно сразу войти:
      if (data.user) setUser(data.user);

      return { success: true };
    } catch (error) {
      console.error('SignUp error:', error.message);
      return { success: false, error: error.message };
    }
  };

  // 🔹 Вход
  const signIn = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Неверный пароль или логин:', error.message);
      return { success: false, error: error.message };
    }
  };

  // 🔹 Выход
  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // 🔹 Обновление профиля
  const updateProfile = async (updates) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: updates
      });

      if (error) throw error;

      // Обновляем пользователя в состоянии
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Update profile error:', error.message);
      return { success: false, error: error.message };
    }
  };

  // 🔹 Обновление пароля
  const updatePassword = async (newPassword) => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Update password error:', error.message);
      return { success: false, error: error.message };
    }
  };

  // 🔹 Отправка OTP по телефону
  const sendPhoneOTP = async (phone) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: phone
      });

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Send OTP error:', error.message);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    updatePassword,
    sendPhoneOTP
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};