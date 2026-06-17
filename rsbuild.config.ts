import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  source: {
    entry: {
      index: './src/index',
      'subdir/main': './src/index',
      'subdir/test': './src/index',
    },
  },
  html: {
    tags: [
      {
        tag: "script",
        head: true,
        append: false,
        attrs: {
          src: "./env-config.js",
        },
      }
    ]
  },
  output: {
    assetPrefix: 'auto'
  }
});
