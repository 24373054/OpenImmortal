import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { Calendar, User } from 'lucide-react';

export default function AnnouncementsPage() {
  const t = useTranslations();

  // Sample announcements - replace with actual data
  const announcements = [
    {
      id: 1,
      title: '瀛州纪开发者社区正式启动',
      date: '2025-11-27',
      author: '刻熵团队',
      content: '我们很高兴地宣布瀛州纪开发者社区正式启动！这是一个专为Web3游戏开发者和爱好者打造的社区平台...',
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-20 sm:pt-24 pb-12 px-4 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 animate-fade-in break-words">
            {t('announcements.title')}
          </h1>

          <div className="space-y-4 sm:space-y-6">
            {announcements.map((announcement, index) => (
              <article
                key={announcement.id}
                className="glass rounded-2xl p-6 sm:p-8 hover-lift transition-all animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 break-words">{announcement.title}</h2>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm opacity-70 mb-3 sm:mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {announcement.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    {announcement.author}
                  </span>
                </div>
                <p className="opacity-80 text-sm sm:text-base break-words">{announcement.content}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
