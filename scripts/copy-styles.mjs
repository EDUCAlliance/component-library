#!/usr/bin/env node
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = process.cwd()
const outDir = join(root, "dist", "styles")
mkdirSync(outDir, { recursive: true })

const styles = {
  "src/assets/tailwind.css": "tailwind.css",
  "src/assets/tailwind-config.css": "tokens.css",
  "src/assets/theme.css": "theme.css",
  "src/assets/base.css": "base.css",
  "src/components/atoms/feedback/sonner/sonner.css": "sonner.css",
  "node_modules/tw-animate-css/dist/tw-animate.css": "animate.css",
}

for (const [source, target] of Object.entries(styles)) {
  copyFileSync(join(root, source), join(outDir, target))
}

// The app entry must not wipe the app's own palette, so it gets the tokens without the color reset.
const tokens = readFileSync(join(root, "src/assets/tailwind-config.css"), "utf8")
writeFileSync(join(outDir, "app-tokens.css"), tokens.replace("--color-*: initial;", ""))

console.log(`✓ Copied styles to dist/styles (${Object.values(styles).join(", ")})`)
