<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { PopoverRoot, PopoverTrigger, PopoverContent, PopoverPortal } from "reka-ui"
import { Checkbox } from "@/components/atoms/forms"
import PrimaryButton from "@/components/atoms/buttons/PrimaryButton.vue"
import { cn } from "@/lib/utils"

export type MultiSelectOption = {
  value: string
  label: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue?: string[]
    options: MultiSelectOption[]
    placeholder?: string
    label?: string
    searchPlaceholder?: string
    disabled?: boolean
    class?: string
    state?: "default" | "error" | "success" | "warning"
  }>(),
  {
    modelValue: () => [],
    placeholder: "All",
    searchPlaceholder: "Search...",
    state: "default",
  },
)

const emit = defineEmits<{
  (e: "update:modelValue", value: string[]): void
  (e: "clear"): void
}>()

const isOpen = ref(false)
const searchQuery = ref("")

watch(isOpen, (open) => {
  if (open) searchQuery.value = ""
})

const selected = computed(() => props.modelValue ?? [])

const filteredOptions = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter((o) => o.label.toLowerCase().includes(q))
})

const isSelected = (value: string) => selected.value.includes(value)

const toggle = (value: string) => {
  const next = isSelected(value)
    ? selected.value.filter((v) => v !== value)
    : [...selected.value, value]
  emit("update:modelValue", next)
}

const clear = () => {
  emit("update:modelValue", [])
  emit("clear")
}

defineExpose({ clear })

const close = () => {
  isOpen.value = false
}

const triggerLabel = computed(() => {
  const selected = props.modelValue ?? []
  if (!selected.length) return props.placeholder
  if (selected.length === 1) {
    return props.options.find((o) => o.value === selected[0])?.label ?? props.placeholder
  }
  return `${selected.length} selected`
})

const stateClasses = {
  default: "border-black-quinternary data-[state=open]:border-black-primary",
  error:
    "border-error-primary focus-visible:border-error-primary data-[state=open]:border-error-primary text-error-quinternary",
  success:
    "border-success-primary focus-visible:border-success-primary data-[state=open]:border-success-primary text-success-quinternary",
  warning:
    "border-warning-primary focus-visible:border-warning-primary data-[state=open]:border-warning-primary text-warning-quinternary",
}

const statusIcons = {
  error: {
    name: "circle-exclamation",
    path: "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z",
  },
  success: {
    name: "circle-check",
    path: "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z",
  },
  warning: {
    name: "triangle-exclamation",
    path: "M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z",
  },
}
</script>

<template>
  <div :class="cn('flex flex-col gap-1', props.class)">
    <p v-if="label" class="text-sm font-bold">{{ label }}</p>

    <PopoverRoot v-model:open="isOpen">
      <PopoverTrigger as-child :disabled="disabled">
        <button
          type="button"
          :disabled="disabled"
          :data-state="isOpen ? 'open' : 'closed'"
          :aria-invalid="props.state === 'error' ? 'true' : undefined"
          :class="
            cn(
              'focus-visible:border-ring group flex h-11 w-fit min-w-[160px] items-center justify-between gap-2 rounded-md border bg-transparent py-3 pr-3 pl-4 text-sm whitespace-nowrap shadow-xs transition-[color,border-radius] duration-150 outline-none',
              'focus:ring-black-secondary hover:rounded-none focus:ring-2 focus:ring-offset-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'data-[state=open]:rounded-none',
              stateClasses[props.state],
            )
          "
        >
          <span class="truncate">{{ triggerLabel }}</span>

          <!-- Status Icon -->
          <svg
            v-if="props.state !== 'default'"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            :data-icon="statusIcons[props.state].name"
            aria-hidden="true"
            :class="
              cn(
                'ml-auto size-4 shrink-0',
                props.state === 'error' && 'text-error-primary',
                props.state === 'success' && 'text-success-primary',
                props.state === 'warning' && 'text-warning-primary',
              )
            "
          >
            <path fill="currentColor" :d="statusIcons[props.state].path" />
          </svg>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            data-icon="chevron-down"
            aria-hidden="true"
            :class="
              cn(
                'text-black-tertiary size-3 shrink-0 duration-200 ease-in-out group-data-[state=open]:rotate-180',
                props.state === 'default' && 'ml-auto',
              )
            "
          >
            <path
              fill="currentColor"
              d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"
            />
          </svg>
        </button>
      </PopoverTrigger>

      <PopoverPortal>
        <PopoverContent
          :side-offset="4"
          align="start"
          :class="
            cn(
              'bg-white-primary border-black-quaternary z-50 min-w-[var(--reka-popover-trigger-width)] border shadow-sm outline-none',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
              'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
              'data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2',
            )
          "
        >
          <div
            v-if="options.length > 5"
            class="border-black-quinternary flex items-center gap-2 border-b px-4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              data-icon="magnifying-glass"
              aria-hidden="true"
              class="text-black-tertiary size-3 shrink-0"
            >
              <path
                fill="currentColor"
                d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"
              />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="searchPlaceholder"
              class="placeholder:text-black-sexternary h-10 w-full border-none bg-transparent text-sm outline-none"
              @keydown.enter.prevent="close"
            />
          </div>

          <div class="max-h-[240px] overflow-y-auto py-1">
            <p v-if="!filteredOptions.length" class="text-black-tertiary px-4 py-2 text-sm">
              No options found.
            </p>
            <button
              v-for="opt in filteredOptions"
              :key="opt.value"
              type="button"
              :disabled="opt.disabled"
              class="focus:bg-white-quinternary flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50"
              @click="!opt.disabled && toggle(opt.value)"
            >
              <Checkbox :checked="isSelected(opt.value)" color="black" />
              <span>{{ opt.label }}</span>
            </button>
          </div>

          <div class="border-black-quinternary flex justify-end border-t p-2">
            <PrimaryButton size="sm" class="w-fit" @click="close"> Done </PrimaryButton>
          </div>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
  </div>
</template>
