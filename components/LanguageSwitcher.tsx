'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const changeLanguage = (locale: string) => {
    startTransition(() => {
      document.cookie = `locale=${locale}; path=/; max-age=31536000`;
      router.refresh();
    });
  };

  return (
    <div className="relative group">
      <button
        className="p-2 rounded-lg glass hover-lift transition-all"
        disabled={isPending}
      >
        <Globe className="w-5 h-5" />
      </button>
      <div className="absolute right-0 mt-2 w-32 glass rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all animate-slide-down">
        <button
          onClick={() => changeLanguage('zh')}
          className="w-full px-4 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          中文
        </button>
        <button
          onClick={() => changeLanguage('en')}
          className="w-full px-4 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          English
        </button>
      </div>
    </div>
  );
}
