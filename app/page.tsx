import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Box, Bot, Coins, Database } from 'lucide-react';

export default function HomePage() {
  const t = useTranslations();

  const features = [
    {
      icon: Box,
      title: t('home.features.blockchain.title'),
      description: t('home.features.blockchain.description'),
    },
    {
      icon: Bot,
      title: t('home.features.ai.title'),
      description: t('home.features.ai.description'),
    },
    {
      icon: Coins,
      title: t('home.features.nft.title'),
      description: t('home.features.nft.description'),
    },
    {
      icon: Database,
      title: t('home.features.immutable.title'),
      description: t('home.features.immutable.description'),
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center p-4 sm:p-6">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 break-words px-2">
              {t('home.hero.title')}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-2 opacity-70 break-words px-2">
              {t('home.hero.subtitle')}
            </p>
            <p className="text-sm sm:text-base md:text-lg mb-8 opacity-60 break-words px-2">
              {t('home.hero.description')}
            </p>
            <Link
              href="/waiting-list"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-lg glass hover-lift transition-all font-medium text-sm sm:text-base"
            >
              {t('home.hero.cta')}
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16 break-words px-2">
              {t('home.features.title')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-6 sm:p-8 hover-lift transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <feature.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-4" />
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 break-words">{feature.title}</h3>
                  <p className="opacity-70 text-sm sm:text-base break-words">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 sm:py-12 px-4 border-t border-border-light dark:border-border-dark">
          <div className="max-w-6xl mx-auto text-center">
            <p className="opacity-70 mb-4 text-sm sm:text-base break-words px-2">{t('footer.description')}</p>
            <p className="text-xs sm:text-sm opacity-50 break-words px-2">{t('footer.copyright')}</p>
          </div>
        </footer>
      </main>
    </>
  );
}
