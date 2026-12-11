<script setup lang="ts">
import { type HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/content/icon"

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"] }>(), {})
</script>

<template>
  <span
    aria-hidden="true"
    :class="cn('text-black-tertiary flex items-center', props.class)"
    v-bind="$attrs"
  >
    <Icon name="chevron-right" class="text-[12px]" />
  </span>
</template>
