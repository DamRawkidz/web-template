import { createRequire } from 'node:module';
import type { StorybookConfig } from '@storybook/angular-vite';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/angular-vite",
  // Angular CLI runs Tailwind automatically; Vite needs it wired into PostCSS explicitly
  async viteFinal(viteConfig) {
    viteConfig.css = {
      ...viteConfig.css,
      postcss: {
        plugins: [
          require('tailwindcss')({ config: require.resolve('../tailwind.config.js') }),
          require('autoprefixer'),
        ],
      },
    };
    return viteConfig;
  },
};
export default config;
