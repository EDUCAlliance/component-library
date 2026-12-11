<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { RangeCalendarNext, type RangeCalendarNextProps, useForwardProps } from "reka-ui"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/content/icon"

const props = defineProps<RangeCalendarNextProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarNext
    data-slot="range-calendar-next-button"
    :class="
      cn(
        'text-black-tertiary size-6 p-0 opacity-50 hover:opacity-100',
        'absolute right-0',
        props.class,
      )
    "
    v-bind="forwardedProps"
  >
    <slot>
      <Icon name="chevron-right" class="text-sm" />
    </slot>
  </RangeCalendarNext>
</template>
