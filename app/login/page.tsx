'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

type AuthMode = 'login' | 'register' | 'reset';
type LoginMethod = 'password' | 'code';

export default function LoginPage() {
  const t = useTranslations();
  const router = useRouter();
  
  const [mode, setMode] = useState<AuthMode>('login');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [code, setCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendCode = async () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('auth.emailInvalid'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const locale = document.cookie.match(/locale=([^;]+)/)?.[1] || 'zh';
      const type = mode === 'reset' ? 'reset' : mode === 'register' ? 'register' : 'login';
      
      const res = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type, locale }),
      });

      if (res.ok) {
        setCountdown(60);
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setError(t('auth.loginFailed'));
      }
    } catch (err) {
      setError(t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(t('auth.emailRequired'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push('/');
      } else {
        setError(data.error || t('auth.invalidCredentials'));
      }
    } catch (err) {
      setError(t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleCodeLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !code) {
      setError(t('auth.codeRequired'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push('/');
      } else {
        setError(data.error || t('auth.loginFailed'));
      }
    } catch (err) {
      setError(t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !code) {
      setError(t('auth.emailRequired'));
      return;
    }

    if (password.length < 6) {
      setError(t('auth.passwordTooShort'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, code }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push('/');
      } else {
        setError(data.error || t('auth.registerFailed'));
      }
    } catch (err) {
      setError(t('auth.registerFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !code) {
      setError(t('auth.emailRequired'));
      return;
    }

    if (password.length < 6) {
      setError(t('auth.passwordTooShort'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, code }),
      });

      const data = await res.json();

      if (res.ok) {
        setMode('login');
        setPassword('');
        setConfirmPassword('');
        setCode('');
        setError('');
      } else {
        setError(data.error || t('auth.loginFailed'));
      }
    } catch (err) {
      setError(t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const renderLoginForm = () => (
    <form onSubmit={loginMethod === 'password' ? handlePasswordLogin : handleCodeLogin} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          <Mail className="w-4 h-4 inline mr-2" />
          {t('auth.emailPlaceholder')}
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
          placeholder={t('auth.emailPlaceholder')}
          disabled={loading}
        />
      </div>

      {loginMethod === 'password' ? (
        <div>
          <label className="block text-sm font-medium mb-2">
            <Lock className="w-4 h-4 inline mr-2" />
            {t('auth.passwordPlaceholder')}
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base pr-10"
              placeholder={t('auth.passwordPlaceholder')}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium mb-2">
            <Lock className="w-4 h-4 inline mr-2" />
            {t('auth.codePlaceholder')}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
              placeholder={t('auth.codePlaceholder')}
              disabled={loading}
            />
            <button
              type="button"
              onClick={sendCode}
              disabled={loading || countdown > 0}
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm sm:text-base"
            >
              {countdown > 0
                ? t('auth.resendCode', { seconds: countdown })
                : loading
                ? t('auth.sendingCode')
                : t('auth.sendCode')}
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm">
        <button
          type="button"
          onClick={() => setLoginMethod(loginMethod === 'password' ? 'code' : 'password')}
          className="text-current opacity-70 hover:opacity-100 transition-opacity"
        >
          {loginMethod === 'password' ? t('auth.loginWithCode') : t('auth.loginWithPassword')}
        </button>
        {loginMethod === 'password' && (
          <button
            type="button"
            onClick={() => setMode('reset')}
            className="text-current opacity-70 hover:opacity-100 transition-opacity"
          >
            {t('auth.forgotPassword')}
          </button>
        )}
      </div>

      {error && (
        <div className="text-red-500 text-sm text-center animate-slide-down break-words">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
      >
        {loading ? t('auth.loggingIn') : t('auth.login')}
      </button>

      <div className="text-center text-sm">
        <span className="opacity-70">{t('auth.noAccount')} </span>
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setError('');
            setPassword('');
            setCode('');
          }}
          className="text-current font-medium hover:opacity-80 transition-opacity"
        >
          {t('auth.registerNow')}
        </button>
      </div>
    </form>
  );

  const renderRegisterForm = () => (
    <form onSubmit={handleRegister} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          <Mail className="w-4 h-4 inline mr-2" />
          {t('auth.emailPlaceholder')}
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
          placeholder={t('auth.emailPlaceholder')}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.passwordPlaceholder')}
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base pr-10"
            placeholder={t('auth.passwordPlaceholder')}
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.confirmPasswordPlaceholder')}
        </label>
        <input
          type={showPassword ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
          placeholder={t('auth.confirmPasswordPlaceholder')}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.codePlaceholder')}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
            placeholder={t('auth.codePlaceholder')}
            disabled={loading}
          />
          <button
            type="button"
            onClick={sendCode}
            disabled={loading || countdown > 0}
            className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm sm:text-base"
          >
            {countdown > 0
              ? t('auth.resendCode', { seconds: countdown })
              : loading
              ? t('auth.sendingCode')
              : t('auth.sendCode')}
          </button>
        </div>
      </div>

      {error && (
        <div className="text-red-500 text-sm text-center animate-slide-down break-words">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
      >
        {loading ? t('auth.registering') : t('auth.register')}
      </button>

      <div className="text-center text-sm">
        <span className="opacity-70">{t('auth.hasAccount')} </span>
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
            setPassword('');
            setConfirmPassword('');
            setCode('');
          }}
          className="text-current font-medium hover:opacity-80 transition-opacity"
        >
          {t('auth.login')}
        </button>
      </div>
    </form>
  );

  const renderResetForm = () => (
    <form onSubmit={handleResetPassword} className="space-y-4">
      <p className="text-sm opacity-70 mb-4">{t('auth.resetPasswordDesc')}</p>
      
      <div>
        <label className="block text-sm font-medium mb-2">
          <Mail className="w-4 h-4 inline mr-2" />
          {t('auth.emailPlaceholder')}
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
          placeholder={t('auth.emailPlaceholder')}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.codePlaceholder')}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
            placeholder={t('auth.codePlaceholder')}
            disabled={loading}
          />
          <button
            type="button"
            onClick={sendCode}
            disabled={loading || countdown > 0}
            className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm sm:text-base"
          >
            {countdown > 0
              ? t('auth.resendCode', { seconds: countdown })
              : loading
              ? t('auth.sendingCode')
              : t('auth.sendCode')}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.newPassword')}
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base pr-10"
            placeholder={t('auth.newPassword')}
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          <Lock className="w-4 h-4 inline mr-2" />
          {t('auth.confirmNewPassword')}
        </label>
        <input
          type={showPassword ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
          placeholder={t('auth.confirmNewPassword')}
          disabled={loading}
        />
      </div>

      {error && (
        <div className="text-red-500 text-sm text-center animate-slide-down break-words">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 sm:py-3 rounded-lg glass hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
      >
        {loading ? t('auth.loggingIn') : t('auth.resetPassword')}
      </button>

      <div className="text-center text-sm">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
            setPassword('');
            setConfirmPassword('');
            setCode('');
          }}
          className="text-current opacity-70 hover:opacity-100 transition-opacity"
        >
          {t('auth.backToLogin')}
        </button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 break-words">{t('auth.title')}</h1>
          <p className="text-xs sm:text-sm opacity-70 break-words px-2">{t('auth.subtitle')}</p>
        </div>

        <div className="glass rounded-2xl p-6 sm:p-8 animate-slide-up">
          {mode === 'login' && renderLoginForm()}
          {mode === 'register' && renderRegisterForm()}
          {mode === 'reset' && renderResetForm()}
        </div>
      </div>
    </div>
  );
}
