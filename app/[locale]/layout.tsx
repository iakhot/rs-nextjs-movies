import ReduxProvider from '@/components/common/ReduxProvider';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SearchBar from '@/components/search/SearchBar';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Client for movies API',
  description: 'Task NextJS for RS School',
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang="{locale}">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="font-sans grid grid-rows-[40px_1fr_40px] justify-items-center min-h-screen p-8 pb-20 gap-10 sm:p-20">
          <NextIntlClientProvider>
            <Header />
            <div>
              <ReduxProvider>
                <SearchBar />
                {children}
              </ReduxProvider>
            </div>
            <Footer />
          </NextIntlClientProvider>
        </div>
      </body>
    </html>
  );
}
