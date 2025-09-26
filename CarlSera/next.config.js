/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exclude backend folder from Next.js compilation
  webpack: (config, { isServer }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
    };
    
    // Ignore backend folder
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/real-estate-backend/**', '**/node_modules/**'],
    };
    
    return config;
  },
  
  // Exclude backend from TypeScript checking
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // Exclude backend from ESLint
  eslint: {
    dirs: ['src'],
  },
}

module.exports = nextConfig
