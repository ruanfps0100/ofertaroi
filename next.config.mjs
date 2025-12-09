/** @type {import('next').NextConfig} */
const nextConfig = {
  // 👍 Standalone: permite gerar build para SSR + rotas dinâmicas + APIs
  output: 'standalone',

  // Variáveis de ambiente públicas (expostas ao cliente)
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  },

  // Configurações de imagem
  images: {
    domains: ['blob.v0.dev'],
    unoptimized: true,
  },

  // ESLint: ignora erros durante o build
  eslint: {
    ignoreDuringBuilds: true,
  },

  // TypeScript: ignora erros durante o build
  typescript: {
    ignoreBuildErrors: true,
  },

  // Configurações experimentais adicionais (opcional)
  experimental: {
    // Adicione recursos experimentais se necessário
  },

  // Webpack: fallback para variáveis de ambiente ausentes no server
  webpack: (config, { isServer }) => {
    if (isServer && !process.env.DATABASE_URL) {
      process.env.DATABASE_URL =
        'postgresql://placeholder:placeholder@placeholder:5432/placeholder';
    }
    return config;
  },
};

export default nextConfig;
