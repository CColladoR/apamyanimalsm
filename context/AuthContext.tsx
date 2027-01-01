import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface LoginResult {
  ok: boolean;
  error?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  isPasswordRecovery: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<LoginResult>;
  updatePassword: (newPassword: string) => Promise<LoginResult>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isAdminUser = (user: User | null | undefined): boolean => {
  return Boolean(user && user.app_metadata?.role === 'admin');
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setUser(data.session?.user ?? null);
      setIsLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      setUser(session?.user ?? null);
      setIsLoadingAuth(false);
      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      } else if (event === 'SIGNED_OUT') {
        setIsPasswordRecovery(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string): Promise<LoginResult> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      return {
        ok: false,
        error:
          error.message === 'Invalid login credentials'
            ? 'Correo o contraseña incorrectos.'
            : error.message,
      };
    }

    if (!isAdminUser(data.user)) {
      await supabase.auth.signOut();
      return {
        ok: false,
        error: 'Esta cuenta no tiene permisos de administrador.',
      };
    }

    setUser(data.user);
    return { ok: true };
  };

  const logout = async (): Promise<void> => {
    await supabase.auth.signOut();
    setUser(null);
    setIsPasswordRecovery(false);
  };

  const sendPasswordReset = async (email: string): Promise<LoginResult> => {
    const trimmed = email.trim();
    if (!trimmed) {
      return { ok: false, error: 'Introduce tu correo electrónico primero.' };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  };

  const updatePassword = async (newPassword: string): Promise<LoginResult> => {
    if (newPassword.length < 8) {
      return { ok: false, error: 'La contraseña debe tener al menos 8 caracteres.' };
    }
    const { data, error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      return { ok: false, error: error.message };
    }
    setUser(data.user ?? null);
    setIsPasswordRecovery(false);
    return { ok: true };
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: isAdminUser(user),
        isLoadingAuth,
        isPasswordRecovery,
        userEmail: user?.email ?? null,
        login,
        logout,
        sendPasswordReset,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
