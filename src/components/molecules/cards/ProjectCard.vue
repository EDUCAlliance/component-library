<template>
  <Card class="w-full">
    <CardHeader class="aspect-[412/264]">
      <BackgroundImage src="/assets/background/project/1.svg" alt="Project 1" />
      <Badge size="sm" color="black">Project</Badge>
      <h4 class="relative text-2xl font-bold text-balance">
        Method of plasma treatment of a surface of a hollow electrically non-conductive body
      </h4>
    </CardHeader>
    <CardBody>
      <p>
        We intend to build an IoT framework that is able to monitor and to simulate as a lining lab
        the "circularity" of a city environment...
      </p>
      <CardDivider class="mt-4" />
      <div class="flex items-center gap-3 py-3">
        <p class="text-base font-bold">Owner</p>
        <div class="flex items-center gap-2">
          <Avatar size="xs">
            <AvatarImage src="https://cataas.com/cat?type=square&width=64" />
            <AvatarFallback>JS</AvatarFallback>
          </Avatar>
          <p>John Doe</p>
        </div>
      </div>
      <CardDivider />
    </CardBody>
    <CardFooter>
      <GhostButton class="text-violet-primary" size="auto">
        View detail <Icon name="arrow-right" class="size-4" />
      </GhostButton>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardHeader, CardBody, CardFooter } from "../../atoms/data-display/card"
import BackgroundImage from "../../atoms/content/BackgroundImage.vue"
import { Badge } from "../../atoms/feedback"
import CardDivider from "../../atoms/data-display/card/CardDivider.vue"
import { Avatar, AvatarImage, AvatarFallback } from "../../atoms/data-display/avatar"
import { GhostButton } from "../../atoms/buttons"
import { Icon } from "@/components/atoms/content/icon"
</script>
