import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Optimize lucide-react imports for tree-shaking
    optimizePackageImports: ['lucide-react'],
    // Enable CSS optimization
    optimizeCss: true,
  },
  // Turbopack configuration for Next.js 16
  turbopack: {
    // Replace Next.js polyfills with empty module for modern browsers
    resolveAlias: {
      'next/dist/build/polyfills/polyfill-module': './src/lib/empty-polyfill.js',
      '../build/polyfills/polyfill-module': './src/lib/empty-polyfill.js',
    },
  },
};

export default nextConfig;
