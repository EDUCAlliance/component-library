<script setup lang="ts">
import { computed, ref, useId, type HTMLAttributes, type Ref } from "vue"
import { useVModel } from "@vueuse/core"
import { Time } from "@internationalized/date"
import {
  ListboxContent,
  ListboxItem,
  ListboxRoot,
  PopoverAnchor,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from "reka-ui"
import { cn } from "@/lib/utils"
import TimeField from "./TimeField.vue"
import { Icon } from "@/components/atoms/content/icon"

const props = withDefaults(
  defineProps<{
    defaultValue?: Time
    modelValue?: Time
    class?: HTMLAttributes["class"]
    state?: "default" | "error" | "success" | "warning"
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    locale?: string
    hourCycle?: 12 | 24
    minValue?: Time
    maxValue?: Time
    step?: number
  }>(),
  {
    state: "default",
    locale: "en-US",
    step: 30,
  },
)

const emits = defineEmits<{
  (e: "update:modelValue", payload: Time | undefined): void
  (e: "clear"): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
}) as Ref<Time | undefined>

const open = ref(false)
const labelId = useId()

const toMinutes = (time: Time) => time.hour * 60 + time.minute

const options = computed(() => {
  const formatter = new Intl.DateTimeFormat(props.locale, {
    timeStyle: "short",
    timeZone: "UTC",
    hourCycle: props.hourCycle && (props.hourCycle === 12 ? "h12" : "h23"),
  })
  const first = props.minValue ? toMinutes(props.minValue) : 0
  const last = props.maxValue ? toMinutes(props.maxValue) : 24 * 60 - 1

  return Array.from({ length: Math.floor((last - first) / props.step) + 1 }, (_, index) => {
    const minutes = first + index * props.step
    return { minutes, label: formatter.format(minutes * 60_000) }
  })
})

const selectedMinutes = computed(() => modelValue.value && toMinutes(modelValue.value))

const onSelect = (minutes: number) => {
  modelValue.value = new Time(Math.floor(minutes / 60), minutes % 60)
  open.value = false
}

const showClear = computed(
  () => props.clearable && !props.disabled && !props.readonly && !!modelValue.value,
)

// Remounts the field, so a half-typed time is dropped as well.
const fieldKey = ref(0)

function clear() {
  modelValue.value = undefined
  fieldKey.value++
  emits("clear")
}

defineExpose({ clear })

const stateClasses = {
  default: "border-black-quinternary focus-within:border-black-primary",
  error: "border-error-primary text-error-quinternary",
  success: "border-success-primary text-success-quinternary",
  warning: "border-warning-primary text-warning-quinternary",
}

const iconMap = {
  error: "circle-exclamation",
  success: "circle-check",
  warning: "triangle-exclamation",
} as const
</script>

<template>
  <div class="flex w-full flex-col gap-2">
    <!-- Label Slot -->
    <p :id="labelId" class="font-bold" v-if="$slots.label">
      <slot name="label" />
    </p>

    <PopoverRoot v-model:open="open">
      <PopoverAnchor as-child>
        <div
          :class="
            cn(
              'bg-white-primary has-[[data-invalid]]:border-error-primary relative flex h-11 w-full items-center gap-2 rounded-md border pr-2 pl-4 text-sm shadow-xs transition-[color,border-radius] duration-150 focus-within:rounded-none hover:rounded-none',
              !props.disabled && stateClasses[props.state],
              props.disabled &&
                'bg-white-tertiary border-black-quaternary text-black-quinternary pointer-events-none',
              props.readonly && 'bg-white-quaternary',
              props.class,
            )
          "
        >
          <TimeField
            :key="fieldKey"
            v-model="modelValue"
            class="flex-1"
            :locale="props.locale"
            :hour-cycle="props.hourCycle"
            :min-value="props.minValue"
            :max-value="props.maxValue"
            :disabled="props.disabled"
            :readonly="props.readonly"
            :invalid="props.state === 'error'"
            :aria-labelledby="$slots.label ? labelId : undefined"
            :aria-label="$slots.label ? undefined : 'Time'"
          />

          <button
            v-if="showClear"
            type="button"
            aria-label="Clear"
            class="text-black-tertiary hover:text-black-primary flex cursor-pointer items-center"
            @click="clear"
          >
            <Icon name="xmark" class="text-[14px]" />
          </button>

          <!-- Status Icon -->
          <Icon
            v-if="props.state !== 'default'"
            :name="iconMap[props.state]"
            :class="[
              'text-[16px]',
              props.state === 'error' && 'text-error-primary',
              props.state === 'success' && 'text-success-primary',
              props.state === 'warning' && 'text-warning-primary',
            ]"
          />

          <PopoverTrigger
            :disabled="props.disabled || props.readonly"
            aria-label="Choose time"
            class="text-black-primary focus-visible:bg-white-quaternary flex size-8 items-center justify-center rounded-md outline-none disabled:cursor-not-allowed"
          >
            <Icon
              name="clock"
              :class="cn('text-[16px]', props.disabled && 'text-black-quinternary')"
            />
          </PopoverTrigger>
        </div>
      </PopoverAnchor>

      <PopoverPortal>
        <PopoverContent
          align="start"
          :side-offset="4"
          class="bg-white-primary border-black-quaternary data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 z-50 w-(--reka-popper-anchor-width) min-w-[8rem] border shadow-sm outline-hidden"
        >
          <ListboxRoot
            :model-value="selectedMinutes"
            selection-behavior="replace"
            @update:model-value="onSelect($event as number)"
          >
            <ListboxContent
              class="max-h-60 overflow-y-auto py-1 outline-none"
              :aria-labelledby="$slots.label ? labelId : undefined"
              :aria-label="$slots.label ? undefined : 'Time'"
            >
              <ListboxItem
                v-for="option in options"
                :key="option.minutes"
                :value="option.minutes"
                class="data-[highlighted]:bg-white-quinternary cursor-pointer px-4 py-2 text-sm tabular-nums outline-none data-[state=checked]:font-bold"
              >
                {{ option.label }}
              </ListboxItem>
            </ListboxContent>
          </ListboxRoot>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>

    <!-- Helper Slot -->
    <p class="text-black-tertiary text-sm" v-if="$slots.helper">
      <slot name="helper" />
    </p>
  </div>
</template>
