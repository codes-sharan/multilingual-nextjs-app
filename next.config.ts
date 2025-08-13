// next.config.ts
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {} // Change from boolean to empty object
  }
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);


// import { NextConfig } from 'next';
// import createNextIntlPlugin from 'next-intl/plugin';

// const nextConfig: NextConfig = {
//   // Add experimental serverActions if needed
//   experimental: {
//     serverActions: true,
//   }
// };

// const withNextIntl = createNextIntlPlugin();
// export default withNextIntl(nextConfig);

