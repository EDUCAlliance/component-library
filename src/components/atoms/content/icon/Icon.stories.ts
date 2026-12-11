import type { Meta, StoryObj } from "@storybook/vue3-vite"
import Icon from "./Icon.vue"
import { icons, type IconName } from "./icons"

const names = Object.keys(icons) as IconName[]

const meta = {
  title: "Atoms/Content/Icon",
  component: Icon,
  argTypes: {
    name: { control: "select", options: names, description: "Name of the icon." },
    class: { control: "text", description: "Additional classes, typically the size and color." },
  },
  args: {
    name: "house",
  },
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Icon** renders one of the icons built into the library as an inline SVG, no icon package is needed.

It takes the size and color of the surrounding text, \`class\` overrides both.
        `,
      },
    },
  },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Base: Story = {}

export const SizeAndColor: Story = {
  args: {
    class: "text-pink-primary size-8",
  },
}

export const AllIcons: Story = {
  render: () => ({
    components: { Icon },
    setup() {
      return { names }
    },
    template: `
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div v-for="name in names" :key="name" class="flex items-center gap-3 text-sm">
          <Icon :name="name" class="text-xl" />
          {{ name }}
        </div>
      </div>
    `,
  }),
}
