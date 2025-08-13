// app/page.tsx
import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('HomePage');
  
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">{t('title')}</h1>
      <p className="text-lg">
        Current language: {t('locale')}
      </p>
    </div>
  );
}

