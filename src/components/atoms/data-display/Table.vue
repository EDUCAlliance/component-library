<template>
  <table class="bg-white-primary w-full border-separate border-spacing-0 overflow-hidden">
    <thead>
      <tr>
        <th
          v-for="(col, idx) in columns"
          :key="idx"
          :class="['bg-white-primary px-4 py-2 text-left font-semibold', colorBorderClass]"
        >
          <slot :name="`header-${col.key}`">{{ col.label }}</slot>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIdx) in rows" :key="rowIdx">
        <td
          v-for="(col, colIdx) in columns"
          :key="colIdx"
          :class="[
            'bg-white-primary border-border px-4 py-2',
            rowIdx < rows.length - 1 && 'border-b',
          ]"
        >
          <slot :name="`cell-${col.key}`" :row="row">{{ row[col.key] }}</slot>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    columns: Array<{ key: string; label: string }>
    rows: Array<Record<string, unknown>>
    color?: "yellow" | "pink" | "green" | "orange" | "violet"
  }>(),
  {
    color: "yellow",
  },
)

const colorBorderClass = computed(() => {
  switch (props.color) {
    case "yellow":
      return "border-y-2 border-yellow-primary"
    case "pink":
      return "border-y-2 border-pink-primary"
    case "green":
      return "border-y-2 border-green-primary"
    case "orange":
      return "border-y-2 border-orange-primary"
    case "violet":
      return "border-y-2 border-violet-primary"
    default:
      return "border-y-2 border-yellow-primary"
  }
})
</script>
