import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import { mergeConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

const config: StorybookConfig = {
  stories: ['../src/ui/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {}
  },

  async viteFinal(config) {
    config.plugins ??= []
    config.plugins.push(tsconfigPaths())

    return mergeConfig(config, {
      plugins: [tailwindcss()]
    })
  }
}

export default config
