'use client';

import React from 'react';
import { LocaleToggle } from '@/components/layout/LocaleToggle';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { Link, usePathname } from '@/i18n/navigation';
import ThemeContextProvider from '@/providers/ThemeContextProvider';
import { useTranslations } from 'next-intl';

function Header() {
  const pathname = usePathname();
  const t = useTranslations('RootLayout');

  const navLink =
    pathname === '/about' ? (
      <Link href="/">{t('homeLink')}</Link>
    ) : (
      <Link href="/about">{t('aboutLink')}</Link>
    );
  return (
    <>
      <ThemeContextProvider>
        <div className="w-full ">
          <div className="float-left font-semibold">{navLink}</div>
          <div className="flex flex-row absolute justify-self-end-safe gap-4">
            <LocaleToggle />
            <ThemeToggle />
          </div>
        </div>
      </ThemeContextProvider>
    </>
  );
}

export default Header;
