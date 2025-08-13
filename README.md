# Multilingual Next.js Application with next-intl
This is a multilingual Next.js application that supports English and Nepali languages. The application uses next-intl for internationalization and stores language preferences in cookies without modifying the URL structure.

## Features
🌐 English and Nepali language support

🍪 Cookie-based language preference storage

🔄 Language switcher in the navigation bar

🚀 Next.js App Router implementation

⚡️ Turbopack for fast development

💅 Tailwind CSS for styling

## Project Structure

```
├── app/
│   ├── layout.tsx            # Root layout with language provider
│   └── page.tsx              # Home page with content
├── components/
│   └── LanguageSwitcher.tsx  # Language switching component
├── i18n/
│   └── request.ts            # i18n configuration
├── messages/
│   ├── en.json              # English translations
│   └── ne.json              # Nepali translations
├── middleware.ts            # Middleware for cookie handling
├── next.config.ts           # Next.js configuration
└── package.json
```

## Getting Started

### Installation
Clone the repository:

```bash
git clone https://github.com/codes-sharan/multilingual-nextjs-app.git
cd multilingual-nextjs-app
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open your browser at http://localhost:3000

### Configuration
The application is configured to support English (en) and Nepali (ne) languages by default. You can modify this by:

- Adding new language files in the messages/ directory
- Updating the i18n/request.ts file
- Adding new buttons to the LanguageSwitcher component

## Usage

### Switching Languages
Click the language buttons in the navigation bar to switch between English and Nepali:

- English: Displays content in English
- नेपाली: Displays content in Nepali

The selected language is stored in a cookie and will persist across visits.

### Adding New Content
1. Create a new page in the app/ directory
2. Use the useTranslations hook to access translations:

```tsx
import { useTranslations } from 'next-intl';

export default function MyPage() {
  const t = useTranslations('MyPage');
  return <h1>{t('title')}</h1>;
}
```

3. Add translations to both language files:

```json
// messages/en.json
{
  "MyPage": {
    "title": "My New Page"
  }
}
```

```json
// messages/ne.json
{
  "MyPage": {
    "title": "मेरो नयाँ पृष्ठ"
  }
}
```

### Adding New Languages
1. Create a new JSON file in the messages/ directory (e.g., fr.json)
2. Add translations for the new language
3. Update the LanguageSwitcher component to include a button for the new language
4. Modify the i18n/request.ts file to recognize the new language code

## Dependencies
- next (v15.4.6)
- next-intl (i18n library)
- react (v19.1.0)
- react-dom (v19.1.0)

## Troubleshooting
If you encounter any issues:

- Ensure all dependencies are installed:
```bash
pnpm install
```

- Verify your translation files are properly formatted:
```bash
pnpm lint
```

- Check the browser console for any error messages
- Clear your browser cookies if you experience language persistence issues

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


**Note**: This application requires Node.js v18 or later to run. Make sure you have the correct version installed before proceeding.