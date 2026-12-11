import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { ref } from "vue"
import { Time } from "@internationalized/date"
import TimePicker from "./TimePicker.vue"

const meta = {
  title: "Atoms/Forms/TimePicker",
  component: TimePicker,
  argTypes: {
    modelValue: { control: false, description: "Selected time (`v-model`), a `Time`." },
    defaultValue: { control: false, description: "Time selected on first render." },
    state: {
      control: "select",
      options: ["default", "error", "success", "warning"],
      description: "Validation state (default, error, success, warning)",
    },
    step: {
      control: { type: "number", min: 1 },
      description: "Gap in minutes between the times in the list. Any minute can still be typed.",
    },
    hourCycle: {
      control: "select",
      options: [12, 24],
      description: "Forces the 12 or 24 hour clock, defaults to the one used by `locale`.",
    },
    locale: { control: "text", description: "Locale used to format the time." },
    minValue: { control: false, description: "Earliest time. An earlier typed time is marked." },
    maxValue: { control: false, description: "Latest time. A later typed time is marked." },
    clearable: {
      control: "boolean",
      description: "Shows a clear button while a time is selected. Emits `clear`.",
    },
    disabled: { control: "boolean", description: "Disabled state" },
    readonly: { control: "boolean", description: "Readonly state" },
    class: { control: "text", description: "Additional classes for the field" },
  },
  render: (args) => ({
    components: { TimePicker },
    setup() {
      const value = ref(args.modelValue)

      return { args, value }
    },
    template: `<TimePicker v-bind="args" v-model="value" class="w-[200px]" />`,
  }),
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**TimePicker** lets the user type a time or pick it from a list, with the same API and states as Input.

Built from Reka UI \`TimeField\`, \`Popover\` and \`Listbox\`. The value is a \`Time\` from \`@internationalized/date\`.

- \`label\` and \`helper\` slots, same as \`Input\`.
- \`state\` for form validation (error, success, warning).
- \`step\`, \`minValue\` and \`maxValue\` to control the offered times.
- Exposes \`clear()\` on the template ref, so the value can be emptied from outside.
        `,
      },
    },
  },
} satisfies Meta<typeof TimePicker>

export default meta

type Story = StoryObj<typeof meta>

export const Base: Story = {
  args: {
    hourCycle: 24,
  },
}

export const WithValue: Story = {
  args: {
    modelValue: new Time(9, 30),
    hourCycle: 24,
  },
  parameters: {
    docs: {
      source: {
        code: `<script setup lang="ts">
import { ref } from "vue"
import { Time } from "@internationalized/date"

const value = ref(new Time(9, 30))
</script>

<template>
  <TimePicker v-model="value" :hour-cycle="24" />
</template>`,
      },
    },
  },
}

export const TwelveHour: Story = {
  args: {
    modelValue: new Time(14, 30),
    hourCycle: 12,
  },
}

export const StepAndBounds: Story = {
  args: {
    hourCycle: 24,
    step: 15,
    minValue: new Time(8, 0),
    maxValue: new Time(17, 0),
  },
  parameters: {
    docs: {
      description: {
        story: "The list offers times from `minValue` to `maxValue` every `step` minutes.",
      },
      source: {
        code: `<TimePicker
  v-model="value"
  :hour-cycle="24"
  :step="15"
  :min-value="new Time(8, 0)"
  :max-value="new Time(17, 0)"
/>`,
      },
    },
  },
}

export const Clearable: Story = {
  args: {
    modelValue: new Time(9, 30),
    hourCycle: 24,
    clearable: true,
  },
}

export const WithLabelAndHelper: Story = {
  render: (args) => ({
    components: { TimePicker },
    setup() {
      const value = ref()

      return { args, value }
    },
    template: `
      <TimePicker v-bind="args" v-model="value" class="w-[200px]">
        <template #label>Arrival</template>
        <template #helper>When do you expect to arrive?</template>
      </TimePicker>
    `,
  }),
  args: {
    hourCycle: 24,
  },
  parameters: {
    docs: {
      source: {
        code: `<TimePicker v-model="value" :hour-cycle="24">
  <template #label>Arrival</template>
  <template #helper>When do you expect to arrive?</template>
</TimePicker>`,
      },
    },
  },
}

export const Validation: Story = {
  render: (args) => ({
    components: { TimePicker },
    setup() {
      const value = ref()

      return { args, value }
    },
    template: `
      <TimePicker v-bind="args" v-model="value" :state="value ? 'success' : 'error'" class="w-[200px]">
        <template #label>Arrival</template>
        <template #helper>{{ value ? "Looks good." : "Pick a time." }}</template>
      </TimePicker>
    `,
  }),
  args: {
    hourCycle: 24,
    clearable: true,
  },
  parameters: {
    docs: {
      description: {
        story: "`state` reflects form validation, the `helper` slot carries the message.",
      },
      source: {
        code: `<TimePicker v-model="value" clearable :state="value ? 'success' : 'error'">
  <template #label>Arrival</template>
  <template #helper>{{ value ? "Looks good." : "Pick a time." }}</template>
</TimePicker>`,
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    modelValue: new Time(9, 30),
    disabled: true,
  },
}

export const Readonly: Story = {
  args: {
    modelValue: new Time(9, 30),
    readonly: true,
  },
}
