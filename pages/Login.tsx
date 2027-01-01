import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, AlertCircle, CheckCircle2, Mail, KeyRound } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('myanimalsm@gmail.com');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, sendPasswordReset, updatePassword, isPasswordRecovery } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setSubmitting(true);

    const result = await login(email, password);
    setSubmitting(false);

    if (result.ok) {
      navigate('/');
    } else {
      setError(result.error || 'Credenciales incorrectas');
    }
  };

  const handleResetRequest = async () => {
    setError('');
    setInfo('');
    setSubmitting(true);

    const result = await sendPasswordReset(email);
    setSubmitting(false);

    if (result.ok) {
      setInfo(`Hemos enviado un enlace a ${email.trim()} para crear o restablecer tu contraseña.`);
    } else {
      setError(result.error || 'No se pudo enviar el enlace de recuperación.');
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (newPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);
    const result = await updatePassword(newPassword);
    setSubmitting(false);

    if (result.ok) {
      navigate('/');
    } else {
      setError(result.error || 'No se pudo actualizar la contraseña.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-stone-50 dark:bg-stone-950 px-4 py-12">
      <div className="max-w-md w-full bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-stone-100 dark:border-stone-800 p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 dark:bg-teal-900/30 rounded-full mb-4 text-primary">
            {isPasswordRecovery ? <KeyRound size={32} /> : <Lock size={32} />}
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-stone-800 dark:text-stone-100">
            {isPasswordRecovery ? 'Nueva Contraseña' : 'Área de Administración'}
          </h1>
          <p className="text-stone-500 dark:text-stone-400 mt-2 text-sm sm:text-base">
            {isPasswordRecovery
              ? 'Elige una contraseña segura (mínimo 8 caracteres) para tu acceso admin.'
              : 'Inicia sesión con tu cuenta administradora de Supabase para gestionar las fichas.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-3 text-sm font-bold border border-red-100 dark:border-red-900/50">
            <AlertCircle size={18} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center gap-3 text-sm font-semibold border border-emerald-200 dark:border-emerald-800/60">
            <CheckCircle2 size={18} className="flex-shrink-0" />
            <span>{info}</span>
          </div>
        )}

        {isPasswordRecovery ? (
          <form onSubmit={handleUpdatePassword} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-2">
                Nueva contraseña
              </label>
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Mínimo 8 caracteres"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-2">
                Confirmar contraseña
              </label>
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Repite la contraseña"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              {submitting ? 'Guardando...' : 'Guardar y entrar'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="myanimalsm@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              {submitting ? 'Entrando...' : 'Entrar'}
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                disabled={submitting}
                onClick={handleResetRequest}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-primary dark:text-stone-400 dark:hover:text-teal-300 transition-colors"
              >
                <Mail size={13} />
                <span>¿Primera vez o olvidaste tu contraseña? Recibir enlace por correo</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
