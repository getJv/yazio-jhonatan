import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import UnpluginTypia from '@ryoppippi/unplugin-typia/rspack';

// Load environment variables based on NODE_ENV
const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development';
const root = process.cwd();
const envPath =
  mode === 'development' ? path.join(root, '.env.development') : path.join(root, '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const { VITE_API_URL = '', VITE_API_TIMEOUT = '' } = process.env;

export default defineConfig({
  plugins: [pluginReact()],
  // Expose env to client code via import.meta.env
  source: {
    define: {
      // Provide both object and per-key defines so code can use either pattern
      'import.meta.env': JSON.stringify({ VITE_API_URL, VITE_API_TIMEOUT }),
      'import.meta.env.VITE_API_URL': JSON.stringify(VITE_API_URL),
      'import.meta.env.VITE_API_TIMEOUT': JSON.stringify(VITE_API_TIMEOUT),
    },
  },
  tools: {
    rspack: {
      plugins: [UnpluginTypia({})],
    },
  },
});
