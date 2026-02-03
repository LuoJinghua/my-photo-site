import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

import vercel from '@astrojs/vercel';

// 从 .env 读取 Sanity 配置（需在 defineConfig 外先加载，因 config 在 Node 中执行）
const env = loadEnv(process.env.MODE ?? 'development', process.cwd(), '');

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sanity({
      projectId: env.PUBLIC_SANITY_PROJECT_ID,
      dataset: env.PUBLIC_SANITY_DATASET,
      studioBasePath: '/studio',
      useCdn: false,
    }),
    react(),
  ],

  adapter: vercel(),
});