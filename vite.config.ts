import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { clientConfig } from './src/config/client';

const htmlEscapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => htmlEscapes[character]);

const clientMetadataPlugin: Plugin = {
  name: 'client-metadata',
  transformIndexHtml(html) {
    const title = `${clientConfig.businessName} | ${clientConfig.tagline}`;
    const description = `${clientConfig.businessName}: ${clientConfig.description}`;

    return html
      .replaceAll('%CLIENT_TITLE%', escapeHtml(title))
      .replaceAll('%CLIENT_DESCRIPTION%', escapeHtml(description));
  }
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [clientMetadataPlugin, react()],
});
