import '../src/index.css'

import type { Preview } from '@storybook/react-vite'

import { NSUIProvider } from '../src/provider/NSUIProvider'

const preview: Preview = {
  decorators: [
    (Story) => (
      <NSUIProvider>
        <Story />
      </NSUIProvider>
    )
  ]
}

export default preview
