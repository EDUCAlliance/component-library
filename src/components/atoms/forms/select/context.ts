import type { InjectionKey, Ref } from "vue"

export type SelectState = "default" | "error" | "success" | "warning"

export interface SelectClearContext {
  clearable: Ref<boolean>
  onClear: () => void
  registerClear: (clear: () => void) => void
}

export const selectClearContextKey: InjectionKey<SelectClearContext> = Symbol("SelectClearContext")

export const selectStateContextKey: InjectionKey<Ref<SelectState>> = Symbol("SelectStateContext")
