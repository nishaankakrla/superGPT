import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          chat: path.resolve(__dirname, 'chat.html'),
          agents: path.resolve(__dirname, 'agents.html'),
          task: path.resolve(__dirname, 'task.html'),
          workflows: path.resolve(__dirname, 'workflows.html'),
          files: path.resolve(__dirname, 'files.html'),
          history: path.resolve(__dirname, 'history.html'),
          templates: path.resolve(__dirname, 'templates.html'),
          settings: path.resolve(__dirname, 'settings.html'),
          'gpt-builder': path.resolve(__dirname, 'gpt-builder.html'),
          skills: path.resolve(__dirname, 'skills.html'),
          tools: path.resolve(__dirname, 'tools.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
