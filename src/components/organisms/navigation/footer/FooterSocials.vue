<template>
  <div
    v-bind="$attrs"
    class="[&>a]:text-black-tertiary [&>a]:hover:text-black-primary mt-4 flex items-center gap-6 [&>a]:transition-colors"
  >
    <a
      v-for="social in socials"
      :key="social.href"
      :href="social.href"
      :aria-label="social.label"
      rel="noreferrer"
      target="_blank"
    >
      <Icon :name="social.icon" class="text-[16px]" />
    </a>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@/components/atoms/content/icon"

defineOptions({ inheritAttrs: false })

const socials = [
  {
    href: "https://www.facebook.com/educunivercity",
    label: "EDUC on Facebook",
    icon: "facebook-f",
  },
  {
    href: "https://x.com/EDUCUniverCity",
    label: "EDUC on X",
    icon: "x-twitter",
  },
  {
    href: "https://www.instagram.com/educunivercity/",
    label: "EDUC on Instagram",
    icon: "instagram",
  },
  {
    href: "https://www.youtube.com/@educunivercity9394",
    label: "EDUC on YouTube",
    icon: "youtube",
  },
  {
    href: "https://www.linkedin.com/company/european-digital-univercity",
    label: "EDUC on LinkedIn",
    icon: "linkedin-in",
  },
] as const
</script>
