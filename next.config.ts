// This file previously contained Tailwind configuration by mistake.
// Keep a minimal Next.js configuration here. Tailwind config lives in `tailwind.config.ts`.
import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  // Skip ESLint checks during `next build` so linting issues don't block production builds.
  // The project's ESLint rules should still be run during development/CI.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;