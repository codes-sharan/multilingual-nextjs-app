

// components/LanguageSwitcher.tsx
'use client';

import { useRouter } from 'next/navigation';

export default function LanguageSwitcher() {
  const router = useRouter();

  const changeLanguage = (locale: string) => {
    // Set cookie with 1 year expiration
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    // Refresh the page to apply new language
    router.refresh();
  };

  return (
    <div className="flex gap-2">
      <button 
        onClick={() => changeLanguage('en')}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        English
      </button>
      <button 
        onClick={() => changeLanguage('ne')}
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        नेपाली
      </button>
    </div>
  );
}