


import LanguageSwitcher from '@/components/LanguateSwitcher';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body>
        <header className="bg-white shadow-md py-4 px-6">
          <div className="container mx-auto flex justify-end">
            <LanguageSwitcher />
          </div>
        </header>
        
        <main className="container mx-auto py-8 px-4">
          <NextIntlClientProvider>
            {children}
          </NextIntlClientProvider>
        </main>
        
        <footer className="bg-gray-800 text-white py-6 mt-8">
          <div className="container mx-auto px-4 text-center">
            © {new Date().getFullYear()} My Website
          </div>
        </footer>
      </body>
    </html>
  );
}

