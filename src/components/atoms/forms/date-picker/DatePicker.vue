<script setup lang="ts">
import { computed, ref, shallowRef, watch, type HTMLAttributes, type Ref } from "vue"
import { useVModel } from "@vueuse/core"
import {
  getLocalTimeZone,
  Time,
  toCalendarDate,
  toCalendarDateTime,
  toTime,
} from "@internationalized/date"
import {
  type DateValue,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
  useDateFormatter,
} from "reka-ui"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/atoms/date-time/calendar"
import type { CalendarColor } from "@/components/atoms/date-time/colors"
import PrimaryButton from "@/components/atoms/buttons/PrimaryButton.vue"
import TimeField from "../time-picker/TimeField.vue"
import { Icon } from "@/components/atoms/content/icon"

const props = withDefaults(
  defineProps<{
    defaultValue?: DateValue
    modelValue?: DateValue
    class?: HTMLAttributes["class"]
    state?: "default" | "error" | "success" | "warning"
    color?: CalendarColor
    disabled?: boolean
    readonly?: boolean
    placeholder?: string
    locale?: string
    minValue?: DateValue
    maxValue?: DateValue
    isDateDisabled?: (date: DateValue) => boolean
    isDateUnavailable?: (date: DateValue) => boolean
    withTime?: boolean
    hourCycle?: 12 | 24
    timeLabel?: string
    doneLabel?: string
    invalidTimeMessage?: string
  }>(),
  {
    state: "default",
    color: "black",
    locale: "en-US",
    timeLabel: "Time",
    doneLabel: "Done",
    invalidTimeMessage: "Select a valid time.",
  },
)

const emits = defineEmits<{
  (e: "update:modelValue", payload: DateValue | undefined): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
}) as Ref<DateValue | undefined>

const open = ref(false)

const formattedValue = computed(() => {
  if (!modelValue.value) return undefined

  const formatter = useDateFormatter(props.locale)
  if (!props.withTime) return formatter.selectedDate(modelValue.value, false)

  return formatter.custom(modelValue.value.toDate(getLocalTimeZone()), {
    dateStyle: "long",
    timeStyle: "short",
    hourCycle: props.hourCycle && (props.hourCycle === 12 ? "h12" : "h23"),
  })
})

const date = shallowRef<DateValue>()
const time = shallowRef<Time>()

watch([open, modelValue], ([isOpen, value], [wasOpen]) => {
  if (!isOpen || !props.withTime) return

  // Deselecting the day in the calendar keeps the time for the next one.
  if (wasOpen && !value && !date.value) return

  date.value = value && toCalendarDate(value)
  time.value = value && "hour" in value ? toTime(value) : new Time(0, 0)
})

const dateTime = computed(() =>
  date.value && time.value ? toCalendarDateTime(date.value, time.value) : undefined,
)

const isTimeInvalid = computed(() => {
  if (!dateTime.value) return false

  const { minValue, maxValue } = props

  return (
    (!!minValue &&
      "hour" in minValue &&
      dateTime.value.compare(toCalendarDateTime(minValue)) < 0) ||
    (!!maxValue && "hour" in maxValue && dateTime.value.compare(toCalendarDateTime(maxValue)) > 0)
  )
})

// The calendar compares whole days, a bound with a time would disable its own day.
const calendarMinValue = computed(() =>
  props.withTime && props.minValue ? toCalendarDate(props.minValue) : props.minValue,
)
const calendarMaxValue = computed(() =>
  props.withTime && props.maxValue ? toCalendarDate(props.maxValue) : props.maxValue,
)

const applyDateTime = () => {
  if (dateTime.value && !isTimeInvalid.value) modelValue.value = dateTime.value
}

const onTime = (value: Time | undefined) => {
  time.value = value
  applyDateTime()
}

const onSelect = (value: DateValue | undefined) => {
  if (props.withTime) {
    date.value = value
    if (value) applyDateTime()
    else modelValue.value = undefined
    return
  }

  modelValue.value = value
  open.value = false
}

const stateClasses = {
  default: "border-black-quinternary data-[state=open]:border-black-primary",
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
    <p class="font-bold" v-if="$slots.label">
      <slot name="label" />
    </p>

    <PopoverRoot v-model:open="open">
      <PopoverTrigger
        :disabled="props.disabled || props.readonly"
        :class="
          cn(
            'bg-white-primary relative flex h-10.5 w-full cursor-pointer items-center gap-2 rounded-md border px-4 py-3 text-left text-sm shadow-xs transition-[color,border-radius] duration-150 outline-none hover:rounded-none focus-visible:rounded-none data-[state=open]:rounded-none',
            !props.disabled && stateClasses[props.state],
            props.disabled &&
              'bg-white-tertiary border-black-quaternary text-black-quinternary cursor-not-allowed',
            props.readonly && 'bg-white-quaternary cursor-default hover:rounded-md',
            props.class,
          )
        "
        :aria-invalid="props.state === 'error' ? 'true' : undefined"
      >
        <Icon
          name="calendar-days"
          :class="
            cn('text-[16px]', props.disabled ? 'text-black-quinternary' : 'text-black-primary')
          "
        />

        <span :class="cn('flex-1 truncate', !formattedValue && 'text-black-sexternary')">
          {{ formattedValue ?? props.placeholder }}
        </span>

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
      </PopoverTrigger>

      <PopoverPortal>
        <PopoverContent
          align="start"
          :side-offset="4"
          class="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 z-50 outline-hidden"
        >
          <div
            class="bg-white-primary border-black-quaternary rounded-xl border shadow-[1px_2px_2px_rgba(61,61,59,0.1)]"
          >
            <Calendar
              :model-value="props.withTime ? date : modelValue"
              :color="props.color"
              :locale="props.locale"
              :min-value="calendarMinValue"
              :max-value="calendarMaxValue"
              :is-date-disabled="props.isDateDisabled"
              :is-date-unavailable="props.isDateUnavailable"
              initial-focus
              class="border-0"
              @update:model-value="onSelect"
            />

            <div
              v-if="props.withTime"
              class="border-black-quaternary flex flex-col gap-3 border-t p-3"
            >
              <div class="flex flex-wrap items-end gap-3">
                <div class="flex flex-col gap-1">
                  <p class="text-sm font-bold">{{ props.timeLabel }}</p>
                  <TimeField
                    :model-value="time"
                    :aria-label="props.timeLabel"
                    :locale="props.locale"
                    :hour-cycle="props.hourCycle"
                    :invalid="isTimeInvalid"
                    :class="
                      cn(
                        'bg-white-primary border-black-quinternary focus-within:border-black-primary h-9 rounded-md border px-3',
                        isTimeInvalid && 'border-error-primary focus-within:border-error-primary',
                      )
                    "
                    @update:model-value="onTime"
                  />
                </div>
                <PrimaryButton
                  size="sm"
                  class="ml-auto"
                  :disabled="!dateTime || isTimeInvalid"
                  @click="open = false"
                >
                  {{ props.doneLabel }}
                </PrimaryButton>
              </div>

              <p v-if="isTimeInvalid" role="alert" class="text-error-primary text-sm">
                {{ props.invalidTimeMessage }}
              </p>
            </div>
          </div>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>

    <!-- Helper Slot -->
    <p class="text-black-tertiary text-sm" v-if="$slots.helper">
      <slot name="helper" />
    </p>
  </div>
</template>
