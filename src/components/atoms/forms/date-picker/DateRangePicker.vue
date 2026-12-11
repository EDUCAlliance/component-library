<script setup lang="ts">
import { computed, ref, shallowRef, watch, type HTMLAttributes, type Ref } from "vue"
import { useVModel } from "@vueuse/core"
import { Time, toCalendarDate, toCalendarDateTime, toTime } from "@internationalized/date"
import {
  type DateRange,
  type DateValue,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from "reka-ui"
import { cn } from "@/lib/utils"
import { RangeCalendar } from "@/components/atoms/date-time/range-calendar"
import type { CalendarColor } from "@/components/atoms/date-time/colors"
import PrimaryButton from "@/components/atoms/buttons/PrimaryButton.vue"
import TimeField from "../time-picker/TimeField.vue"
import { Icon } from "@/components/atoms/content/icon"

const props = withDefaults(
  defineProps<{
    defaultValue?: DateRange
    modelValue?: DateRange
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
    numberOfMonths?: number
    withTime?: boolean
    hourCycle?: 12 | 24
    startTimeLabel?: string
    endTimeLabel?: string
    doneLabel?: string
    invalidTimeMessage?: string
  }>(),
  {
    state: "default",
    color: "black",
    locale: "en-US",
    numberOfMonths: 2,
    startTimeLabel: "Start time",
    endTimeLabel: "End time",
    doneLabel: "Done",
    invalidTimeMessage: "Select a valid time range.",
  },
)

const emits = defineEmits<{
  (e: "update:modelValue", payload: DateRange): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
}) as Ref<DateRange | undefined>

const open = ref(false)

const formattedValue = computed(() => {
  const { start, end } = modelValue.value ?? {}
  if (!start || !end) return undefined

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const formatter = new Intl.DateTimeFormat(props.locale, {
    dateStyle: "medium",
    ...(props.withTime && {
      timeStyle: "short",
      hourCycle: props.hourCycle && (props.hourCycle === 12 ? "h12" : "h23"),
    }),
  })

  return `${formatter.format(start.toDate(timeZone))} – ${formatter.format(end.toDate(timeZone))}`
})

const dates = shallowRef<DateRange>({ start: undefined, end: undefined })
const startTime = shallowRef<Time>()
const endTime = shallowRef<Time>()

watch([open, modelValue], ([isOpen, value]) => {
  if (!isOpen || !props.withTime) return

  const { start, end } = value ?? {}
  dates.value = { start: start && toCalendarDate(start), end: end && toCalendarDate(end) }
  startTime.value = start && "hour" in start ? toTime(start) : new Time(0, 0)
  endTime.value = end && "hour" in end ? toTime(end) : new Time(23, 59)
})

const dateTimeRange = computed(() => {
  const { start, end } = dates.value
  if (!start || !end || !startTime.value || !endTime.value) return undefined

  return {
    start: toCalendarDateTime(start, startTime.value),
    end: toCalendarDateTime(end, endTime.value),
  }
})

const isTimeInvalid = computed(() => {
  if (!dateTimeRange.value) return false

  const { start, end } = dateTimeRange.value
  const { minValue, maxValue } = props

  return (
    start.compare(end) >= 0 ||
    (!!minValue && "hour" in minValue && start.compare(toCalendarDateTime(minValue)) < 0) ||
    (!!maxValue && "hour" in maxValue && end.compare(toCalendarDateTime(maxValue)) > 0)
  )
})

const timeFieldClasses = computed(() =>
  cn(
    "bg-white-primary border-black-quinternary focus-within:border-black-primary h-9 rounded-md border px-3",
    isTimeInvalid.value && "border-error-primary focus-within:border-error-primary",
  ),
)

// The calendar compares whole days, a bound with a time would disable its own day.
const calendarMinValue = computed(() =>
  props.withTime && props.minValue ? toCalendarDate(props.minValue) : props.minValue,
)
const calendarMaxValue = computed(() =>
  props.withTime && props.maxValue ? toCalendarDate(props.maxValue) : props.maxValue,
)

const applyDateTime = () => {
  if (dateTimeRange.value && !isTimeInvalid.value) modelValue.value = dateTimeRange.value
}

const onStartTime = (value: Time | undefined) => {
  startTime.value = value
  applyDateTime()
}

const onEndTime = (value: Time | undefined) => {
  endTime.value = value
  applyDateTime()
}

const onSelect = (value: DateRange) => {
  if (props.withTime) {
    dates.value = value
    applyDateTime()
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
            <RangeCalendar
              :model-value="props.withTime ? dates : modelValue"
              :color="props.color"
              :locale="props.locale"
              :min-value="calendarMinValue"
              :max-value="calendarMaxValue"
              :is-date-disabled="props.isDateDisabled"
              :is-date-unavailable="props.isDateUnavailable"
              :number-of-months="props.numberOfMonths"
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
                  <p class="text-sm font-bold">{{ props.startTimeLabel }}</p>
                  <TimeField
                    :model-value="startTime"
                    :aria-label="props.startTimeLabel"
                    :locale="props.locale"
                    :hour-cycle="props.hourCycle"
                    :invalid="isTimeInvalid"
                    :class="timeFieldClasses"
                    @update:model-value="onStartTime"
                  />
                </div>
                <div class="flex flex-col gap-1">
                  <p class="text-sm font-bold">{{ props.endTimeLabel }}</p>
                  <TimeField
                    :model-value="endTime"
                    :aria-label="props.endTimeLabel"
                    :locale="props.locale"
                    :hour-cycle="props.hourCycle"
                    :invalid="isTimeInvalid"
                    :class="timeFieldClasses"
                    @update:model-value="onEndTime"
                  />
                </div>
                <PrimaryButton
                  size="sm"
                  class="ml-auto"
                  :disabled="!dateTimeRange || isTimeInvalid"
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
