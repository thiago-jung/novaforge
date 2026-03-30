/**
 * NovaForge — next.config.ts
 * Next.js 15 + App Router
 *
 * Plugins:
 *  - next-intl  → internacionalização pt/en
 *
 * Otimizações:
 *  - Strict Mode habilitado
 *  - Turbopack habilitado (dev)
 *  - Bundle analyzer opcional (ANALYZE=true)
 *  - Headers de segurança em produção
 *  - Domínios de imagem configurados
 */

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n.ts");

const nextConfig: NextConfig = {
  // ─── React ───────────────────────────────────────────────────────────────
  reactStrictMode: true,

  // ─── Imagens ─────────────────────────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Adicionar domínios de CDN de assets orbitais conforme necessário
    ],
  },

  // ─── TypeScript / ESLint ─────────────────────────────────────────────────
  typescript: {
    // Garante que erros de tipo quebrem o build em produção
    ignoreBuildErrors: false,
  },

  eslint: {
    ignoreDuringBuilds: false,
  },

  // ─── Headers de Segurança ─────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Cache longo para assets estáticos com hash
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // ─── Redirects ────────────────────────────────────────────────────────────
  async redirects() {
    return [
      // Redirect de URLs legadas se necessário
      // {
      //   source: "/old-path",
      //   destination: "/new-path",
      //   permanent: true,
      // },
    ];
  },

  // ─── Experimental ─────────────────────────────────────────────────────────
  experimental: {
    // Otimiza imports de pacotes pesados (ex.: Framer Motion)
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default withNextIntl(nextConfig);
