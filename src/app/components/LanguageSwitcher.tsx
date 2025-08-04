'use client';

import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { ChangeEvent } from 'react';
import { setCookie } from 'cookies-next';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;
    
    // Set the cookie using cookies-next
    setCookie('NEXT_LOCALE', newLocale, {
      path: '/',
      maxAge: 31536000, // 1 year
      sameSite: true,
    });
    
    // Reload the page to apply the new locale
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2">
      <span>Language:</span>
      <select 
        value={locale} 
        onChange={handleChange}
        className="border rounded p-1"
      >
        <option value="en">English</option>
        <option value="th">ไทย</option>
      </select>
    </div>
  );
}
