<template>
  <div class="flex items-start gap-3">
    <div class="group grid size-5 shrink-0 grid-cols-1">
      <input
        :id="inputId"
        :name="props.name"
        :value="props.inputValue"
        type="checkbox"
        :checked="isChecked"
        :disabled="props.disabled"
        :aria-describedby="$slots.helper ? helperId : undefined"
        :class="classes"
        @change="onInputChange"
      />
      <Icon
        name="check"
        :class="[
          'pointer-events-none col-start-1 row-start-1 size-3 self-center justify-self-center stroke-3 text-[12px] opacity-0 duration-200 group-has-checked:opacity-100',
          iconColorClass,
        ]"
      />
      <Icon
        name="minus"
        :class="[
          'pointer-events-none col-start-1 row-start-1 self-center justify-self-center stroke-3 text-[12px] opacity-0 duration-200 group-indeterminate:opacity-100',
          iconColorClass,
        ]"
      />
    </div>
    <div v-if="$slots.label || $slots.helper" class="flex flex-col gap-0.5 text-sm">
      <label
        v-if="$slots.label"
        :for="inputId"
        :class="[
          'leading-5 font-bold',
          props.disabled ? 'text-black-quinternary cursor-not-allowed' : 'cursor-pointer',
        ]"
      >
        <slot name="label" />
      </label>
      <p v-if="$slots.helper" :id="helperId" class="text-black-tertiary">
        <slot name="helper" />
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from "vue"
import { Icon } from "@/components/atoms/content/icon"

// import { ref } from "vue"
// import { Switch } from "@headlessui/vue"
// import { computed } from "vue"

// const internalValueRef = ref(false)

// const isControlled = computed(
//   () => props.value !== undefined && typeof props.onChange === "function",
// )

// const isChecked = computed(() => {
//   return isControlled.value ? props.value : internalValueRef.value
// })

// function handleToggle(newValue: boolean) {
//   if (isControlled.value) {
//     props.onChange?.(newValue)
//   } else {
//     internalValueRef.value = newValue
//   }
// }

const props = withDefaults(
  defineProps<{
    disabled?: boolean
    value?: boolean
    modelValue?: boolean
    checked?: boolean
    color?: "black" | "yellow" | "pink" | "green" | "orange" | "violet"
    onChange?: (value: boolean) => void
    name?: string
    id?: string
    inputValue?: string
  }>(),
  {
    disabled: false,
    value: false,
    modelValue: undefined,
    checked: undefined,
    color: "black",
  },
)

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void
  (e: "update:checked", value: boolean): void
}>()

const generatedId = useId()
const inputId = computed(() => props.id ?? generatedId)
const helperId = computed(() => `${inputId.value}-helper`)

const uncontrolled = ref<boolean>(!!props.value)

const isControlled = computed(() => props.modelValue !== undefined || props.checked !== undefined)

const isChecked = computed<boolean>(() => {
  if (props.checked !== undefined) return props.checked
  if (props.modelValue !== undefined) return props.modelValue
  return uncontrolled.value
})

function onInputChange(event: Event) {
  const target = event.target as HTMLInputElement
  const next = target.checked
  if (!isControlled.value) uncontrolled.value = next
  emit("update:modelValue", next)
  emit("update:checked", next)
  props.onChange?.(next)
}

const iconColorClass = computed(() => {
  switch (props.color) {
    case "yellow":
      return "text-black-primary" // Dark text on yellow background
    default:
      return "text-white-primary" // White text on dark backgrounds (black, pink, green, violet)
  }
})

const classes = computed(() => ({
  "border-black-quaternary bg-white-primary hover:not-checked:not-indeterminate:bg-white-tertiary outline-white-tertiary col-start-1 row-start-1 cursor-pointer disabled:cursor-not-allowed appearance-none rounded-sm border transition-[border-radius,background-color,border-color] duration-200 hover:rounded-none hover:outline-2 focus-visible:outline-none disabled:border-black-quaternary disabled:bg-white-tertiary disabled:checked:bg-black-quinternary forced-colors:appearance-auto":
    true,
  "checked:bg-black-primary checked:border-black-primary indeterminate:border-black-primary indeterminate:bg-black-primary":
    props.color === "black",
  "checked:bg-yellow-primary checked:border-yellow-primary indeterminate:border-yellow-primary indeterminate:bg-yellow-primary":
    props.color === "yellow",
  "checked:bg-pink-primary checked:border-pink-primary indeterminate:border-pink-primary indeterminate:bg-pink-primary":
    props.color === "pink",
  "checked:bg-green-primary checked:border-green-primary indeterminate:border-green-primary indeterminate:bg-green-primary":
    props.color === "green",
  "checked:bg-orange-primary checked:border-orange-primary indeterminate:border-orange-primary indeterminate:bg-orange-primary":
    props.color === "orange",
  "checked:bg-violet-primary checked:border-violet-primary indeterminate:border-violet-primary indeterminate:bg-violet-primary":
    props.color === "violet",
}))
</script>
