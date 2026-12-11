import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { ref } from "vue"
import {
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/atoms/forms"
import PrimaryButton from "@/components/atoms/buttons/PrimaryButton.vue"
import MultiSelect, { type MultiSelectOption } from "./MultiSelect.vue"

const FRUITS: MultiSelectOption[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "date", label: "Date" },
]

const DISCIPLINES: MultiSelectOption[] = [
  { value: "computer-science", label: "Computer Science" },
  { value: "mathematics", label: "Mathematics" },
  { value: "physics", label: "Physics" },
  { value: "chemistry", label: "Chemistry" },
  { value: "biology", label: "Biology" },
  { value: "economics", label: "Economics" },
  { value: "law", label: "Law" },
  { value: "medicine", label: "Medicine" },
  { value: "engineering", label: "Engineering" },
  { value: "architecture", label: "Architecture" },
  { value: "arts", label: "Arts" },
  { value: "history", label: "History" },
]

const AUDIENCE: MultiSelectOption[] = [
  { value: "ba", label: "BA" },
  { value: "ba-year-1", label: "Bach. students year 1" },
  { value: "ba-year-2", label: "Bach. students year 2" },
  { value: "ba-year-3", label: "Bach. students year 3" },
  { value: "ma", label: "MA" },
  { value: "phd", label: "PhD" },
]

const meta: Meta<typeof MultiSelect> = {
  title: "Molecules/Forms/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
**MultiSelect** is a multi-selection dropdown with an integrated text search and a confirmation button.

Designed for filter-heavy UIs (such as course catalogues) where users need to select multiple options before applying. Unlike a basic \`TagsInput\`, this component:

- Keeps the dropdown **open** while the user selects
- Allows **text search** when the option list is long (> 5 items)

### Usage
\`\`\`vue
<script setup lang="ts">
import { MultiSelect } from "@EDUCAlliance/component-library"
import { ref } from "vue"

const selected = ref<string[]>([])
const options = [
  { value: "cs", label: "Computer Science" },
  { value: "math", label: "Mathematics" },
]
</script>

<template>
  <MultiSelect
    v-model="selected"
    :options="options"
    label="Discipline"
    placeholder="All"
  />
</template>
\`\`\`

### Events
| Event | Payload | Description |
|---|---|---|
| \`update:modelValue\` | \`string[]\` | Emitted on Done click |
| \`confirm\` | \`string[]\` | Same as above, for explicit confirm handling |
`,
      },
    },
  },
  argTypes: {
    placeholder: { control: "text", description: "Trigger label when nothing selected" },
    label: { control: "text", description: "Label shown above the trigger" },
    searchPlaceholder: {
      control: "text",
      description: "Placeholder text for the search input (shown when options > 5)",
    },
    state: {
      control: "select",
      options: ["default", "error", "success", "warning"],
      description: "Validation state (default, error, success, warning)",
    },
    disabled: { control: "boolean" },
  },
}

export default meta
type Story = StoryObj<typeof MultiSelect>

export const Base: Story = {
  render: (args) => ({
    components: { MultiSelect },
    setup() {
      const selected = ref<string[]>([])
      return { args, selected }
    },
    template: `
      <div class="flex flex-col gap-4">
        <MultiSelect
          v-model="selected"
          :options="args.options"
          :placeholder="args.placeholder"
          :label="args.label"
          :disabled="args.disabled"
          :state="args.state"
        />
        <p class="text-sm text-black-tertiary">Selected: {{ selected.join(', ') || '—' }}</p>
      </div>
    `,
  }),
  args: {
    options: FRUITS,
    placeholder: "All",
    label: "Fruit",
    state: "default",
  },
}

export const Error: Story = {
  ...Base,
  args: {
    ...Base.args,
    state: "error",
  },
}

export const Success: Story = {
  ...Base,
  args: {
    ...Base.args,
    state: "success",
  },
}

export const Warning: Story = {
  ...Base,
  args: {
    ...Base.args,
    state: "warning",
  },
}

export const Validation: Story = {
  render: () => ({
    components: { MultiSelect },
    setup() {
      const selected = ref<string[]>([])
      return { selected, FRUITS }
    },
    template: `
      <MultiSelect
        v-model="selected"
        :options="FRUITS"
        :state="selected.length ? 'success' : 'error'"
        label="Fruit"
        placeholder="Select at least one"
        class="w-[240px]"
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "`state` reflects form validation, here an empty selection is an error.",
      },
      source: {
        code: `<MultiSelect
  v-model="selected"
  :options="options"
  :state="selected.length ? 'success' : 'error'"
  label="Fruit"
  placeholder="Select at least one"
/>`,
      },
    },
  },
}

export const AudienceTargeted: Story = {
  name: "Audience Targeted (Catalogue example)",
  render: () => ({
    components: { MultiSelect },
    setup() {
      const selected = ref<string[]>([])
      return { selected, AUDIENCE }
    },
    template: `
      <div class="flex flex-col gap-4">
        <MultiSelect
          v-model="selected"
          :options="AUDIENCE"
          label="Audience targeted"
          placeholder="All"
        />
        <p class="text-sm text-black-tertiary">Applied: {{ selected.join(', ') || '—' }}</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "Replicates the use-case from the catalogue GitHub issue — target audience selection with a 'Done' button.",
      },
    },
  },
}

export const WithSearch: Story = {
  name: "With Search (Many options)",
  render: () => ({
    components: { MultiSelect },
    setup() {
      const selected = ref<string[]>([])
      return { selected, DISCIPLINES }
    },
    template: `
      <div class="flex flex-col gap-4">
        <MultiSelect
          v-model="selected"
          :options="DISCIPLINES"
          label="Discipline"
          placeholder="All"
          searchPlaceholder="Search disciplines..."
        />
        <p class="text-sm text-black-tertiary">Applied: {{ selected.join(', ') || '—' }}</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "When there are more than 5 options, the search input is automatically shown inside the dropdown.",
      },
    },
  },
}

export const Preselected: Story = {
  render: () => ({
    components: { MultiSelect },
    setup() {
      const selected = ref<string[]>(["apple", "cherry"])
      return { selected, FRUITS }
    },
    template: `
      <div class="flex flex-col gap-4">
        <MultiSelect
          v-model="selected"
          :options="FRUITS"
          label="Fruit"
          placeholder="All"
        />
        <p class="text-sm text-black-tertiary">Applied: {{ selected.join(', ') || '—' }}</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: "Demonstrates component with pre-selected values passed via `v-model`.",
      },
    },
  },
}

export const ResetFilters: Story = {
  render: () => ({
    components: {
      Input,
      Select,
      SelectTrigger,
      SelectContent,
      SelectItem,
      SelectValue,
      MultiSelect,
      PrimaryButton,
    },
    setup() {
      const search = ref<InstanceType<typeof Input>>()
      const language = ref<InstanceType<typeof Select>>()
      const fruits = ref<InstanceType<typeof MultiSelect>>()

      const query = ref("biology")
      const lang = ref<string | undefined>("en")
      const selected = ref<string[]>(["apple", "cherry"])

      const reset = () => {
        search.value?.clear()
        language.value?.clear()
        fruits.value?.clear()
      }

      return { search, language, fruits, query, lang, selected, reset, FRUITS }
    },
    template: `
      <div class="flex w-[300px] flex-col gap-4">
        <Input ref="search" v-model="query" placeholder="Search courses" />
        <Select ref="language" v-model="lang">
          <SelectTrigger class="w-full">
            <SelectValue placeholder="Select a language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="cs">Czech</SelectItem>
          </SelectContent>
        </Select>
        <MultiSelect ref="fruits" v-model="selected" :options="FRUITS" />
        <PrimaryButton size="sm" @click="reset">Reset filters</PrimaryButton>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          "`Input`, `Select` and `MultiSelect` expose `clear()` on their template ref, so a single button can reset a whole filter.",
      },
      source: {
        code: `<script setup lang="ts">
const search = ref<InstanceType<typeof Input>>()
const language = ref<InstanceType<typeof Select>>()
const fruits = ref<InstanceType<typeof MultiSelect>>()

const query = ref("biology")
const lang = ref<string | undefined>("en")
const selected = ref<string[]>(["apple", "cherry"])

const reset = () => {
  search.value?.clear()
  language.value?.clear()
  fruits.value?.clear()
}
</script>

<template>
  <Input ref="search" v-model="query" placeholder="Search courses" />
  <Select ref="language" v-model="lang">
    <SelectTrigger class="w-full">
      <SelectValue placeholder="Select a language" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="en">English</SelectItem>
      <SelectItem value="cs">Czech</SelectItem>
    </SelectContent>
  </Select>
  <MultiSelect ref="fruits" v-model="selected" :options="FRUITS" />
  <PrimaryButton size="sm" @click="reset">Reset filters</PrimaryButton>
</template>`,
      },
    },
  },
}

export const Disabled: Story = {
  render: () => ({
    components: { MultiSelect },
    template: `
      <MultiSelect
        :model-value="['apple']"
        :options="[{ value: 'apple', label: 'Apple' }, { value: 'banana', label: 'Banana' }]"
        label="Fruit"
        disabled
      />
    `,
  }),
}
