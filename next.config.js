/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'www\\.toolnestweb\\.com' }],
      destination: 'https://toolnestweb.com/:path*',
      permanent: true,
    }];
  },
};
module.exports = nextConfig;
