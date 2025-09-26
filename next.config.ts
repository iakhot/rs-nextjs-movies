import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            new URL('https://image.openmoviedb.com/kinopoisk-images/**'),
        ],
    }
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
