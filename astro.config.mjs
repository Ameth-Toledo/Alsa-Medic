// @ts-check
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, envField, fontProviders } from 'astro/config';
import node from '@astrojs/node';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Las páginas siguen siendo estáticas; solo /api/assistant corre en el servidor.
  adapter: node({ mode: 'standalone' }),

  env: {
    schema: {
      GROQ_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // URL de la API para validar la sesión desde el servidor (no es secreta, pero no se expone al navegador).
      API_URL: envField.string({ context: 'server', access: 'public', default: 'http://localhost:8080' }),
      GROQ_MODEL: envField.string({ context: 'server', access: 'secret', default: 'openai/gpt-oss-120b' }),
    },
  },

  fonts: [
    {
      name: 'Poppins',
      cssVariable: '--font-poppins',
      provider: fontProviders.google(),
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },

  integrations: [react()]
});