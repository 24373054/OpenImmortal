import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: '瀛州纪开发者社区 | Yingzhou Developer Community',
  description: '一个被记录在链上的文明的最后纪元 | The Last Era of a Civilization Recorded on the Blockchain',
  keywords: 'Web3, Blockchain, AI, NFT, Game, 瀛州纪, Yingzhou',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <html lang="zh" suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
