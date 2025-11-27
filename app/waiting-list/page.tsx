'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { CheckCircle2 } from 'lucide-react';

export default function WaitingListPage() {
  const t = useTranslations();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const interestOptions = [
    { value: 'gamePlay', label: t('waitingList.gamePlay') },
    { value: 'web3Tech', label: t('waitingList.web3Tech') },
    { value: 'aiNarrative', label: t('waitingList.aiNarrative') },
    { value: 'community', label: t('waitingList.community') },
  ];

  const toggleInterest = (value: string) => {
    setInterests((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/waiting-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, interests, customMessage }),
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json();
        if (res.status === 409) {
          setError(t('waitingList.alreadyJoined'));
        } else {
          setError(t('waitingList.error'));
        }
      }
    } catch (err) {
      setError(t('waitingList.error'));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <>
        <Header />
        <main className="pt-24 pb-12 px-4 min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full text-center animate-fade-in">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500" />
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 break-words px-2">{t('waitingList.success')}</h1>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-12 px-4 min-h-screen">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6 sm:mb-8 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 break-words px-2">{t('waitingList.title')}</h1>
            <p className="opacity-70 text-sm sm:text-base break-words px-2">{t('waitingList.description')}</p>
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 animate-slide-up">
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('waitingList.namePlaceholder')}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
                  placeholder={t('waitingList.namePlaceholder')}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('waitingList.emailPlaceholder')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all text-sm sm:text-base"
                  placeholder={t('waitingList.emailPlaceholder')}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  {t('waitingList.interestLabel')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {interestOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => toggleInterest(option.value)}
                      disabled={loading}
                      className={`px-4 py-2.5 sm:py-3 rounded-lg glass border transition-all text-sm sm:text-base ${
                        interests.includes(option.value)
                          ? 'border-current ring-2 ring-current'
                          : 'border-border-light dark:border-border-dark hover:border-current'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('waitingList.customMessageLabel')}
                </label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 rounded-lg glass border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-current transition-all resize-none text-sm sm:text-base"
                  placeholder={t('waitingList.customMessagePlaceholder')}
                  rows={4}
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
                {loading ? t('waitingList.submitting') : t('waitingList.submit')}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
