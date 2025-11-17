import withBundleAnalyzer from '@next/bundle-analyzer';
import type { NextConfig } from 'next';

let nextConfig: NextConfig = {
  experimental: {
    typedEnv: true,
    viewTransition: true,
  },
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: true,
  },
};

if (process.env['ANALYZE'] === 'true') {
  nextConfig = withBundleAnalyzer({ enabled: true })(nextConfig);
}

export default nextConfig;
