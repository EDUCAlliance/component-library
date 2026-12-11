<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"
import { icons, type IconName } from "./icons"

const props = defineProps<{
  name: IconName
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="icons[props.name].viewBox"
    :data-icon="props.name"
    aria-hidden="true"
    :class="cn('inline-block h-[1em] overflow-visible align-[-0.125em]', props.class)"
  >
    <path fill="currentColor" :d="icons[props.name].path" />
  </svg>
</template>
