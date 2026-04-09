import { ALL_COMPONENT_META } from "@dds/components";
export type { ComponentMeta } from "@dds/components";

export const COMPONENTS = ALL_COMPONENT_META;

export function slug(s: string) {
  return s
    .replace(/([A-Z])/g, "-$1")
    .toLowerCase()
    .replace(/^-/, "");
}
