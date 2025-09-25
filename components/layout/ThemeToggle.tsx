'use client';

import { useContext } from 'react';
import { ThemeContext } from '@/context/ThemeContext';
import cn from 'classnames';
import { useTranslations } from 'next-intl';
import styles from './layout.module.css';

function ThemeToggle() {
  const { currentTheme, handleThemeSwitch } = useContext(ThemeContext);
  const t = useTranslations('ThemeToggle');
  const labelStyle = cn(styles.switchLabel, 'font-semibold');
  const sliderStyle = cn(styles.slider, styles.round);
  return (
    <div className="flex gap-[3px]">
      <p className={labelStyle}>{t('light')}</p>
      <label className={styles.switch}>
        <input
          type="checkbox"
          checked={currentTheme === 'dark'}
          onChange={() =>
            handleThemeSwitch(currentTheme === 'dark' ? 'light' : 'dark')
          }
        />
        <div className={sliderStyle}></div>
      </label>
      <p className={labelStyle}>{t('dark')}</p>
    </div>
  );
}

export default ThemeToggle;
