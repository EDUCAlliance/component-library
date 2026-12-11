import type { Preview } from "@storybook/vue3-vite"
import "../src/assets/main.css"

// Registered globally, so stories can use it in their templates
import { setup } from "@storybook/vue3-vite"
import { Icon } from "../src/components/atoms/content/icon"

setup((app) => {
  app.component("Icon", Icon)
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
