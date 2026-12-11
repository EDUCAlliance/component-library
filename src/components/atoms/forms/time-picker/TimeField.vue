<script setup lang="ts">
import { TimeFieldInput, TimeFieldRoot } from "reka-ui"
import type { Time } from "@internationalized/date"

const props = defineProps<{
  modelValue?: Time
  locale?: string
  hourCycle?: 12 | 24
  minValue?: Time
  maxValue?: Time
  disabled?: boolean
  readonly?: boolean
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: Time | undefined): void
}>()
</script>

<template>
  <TimeFieldRoot
    v-slot="{ segments }"
    v-bind="props"
    granularity="minute"
    class="flex items-center text-sm whitespace-nowrap"
    @update:model-value="emits('update:modelValue', $event as Time | undefined)"
  >
    <TimeFieldInput
      v-for="(segment, index) in segments"
      :key="`${segment.part}-${index}`"
      :part="segment.part"
      :class="
        segment.part !== 'literal' &&
        'focus:bg-white-quaternary rounded-sm px-0.5 tabular-nums outline-none'
      "
    >
      {{ segment.value }}
    </TimeFieldInput>
  </TimeFieldRoot>
</template>
