import type { SelectOption } from "./types";

export function getValidOptions(options: SelectOption[]) {
  return options.filter((option) => option.value.trim() !== "");
}
