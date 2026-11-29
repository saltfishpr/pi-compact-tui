import { Type, type TUnsafe } from "typebox";

/**
 * Creates a string enum schema (`{ type: "string", enum: [...] }`) typed as TypeBox `TUnsafe<T[number]>`.
 *
 * Pi's published `@earendil-works/pi-ai` package types `StringEnum` with `@earendil-works/pi-schema`'s `Schema<T>`,
 * which TypeBox's `Type.Object` / `Type.Optional` cannot infer under `tsc`. This helper produces the same
 * JSON Schema object as Pi's runtime `StringEnum` while preserving strict TypeBox type inference.
 */
export function StringEnum<T extends readonly string[]>(
  values: T,
  options?: { description?: string; default?: T[number] },
): TUnsafe<T[number]> {
  return Type.Unsafe<T[number]>({
    type: "string",
    enum: [...values] as T[number][],
    ...(options?.description !== undefined && { description: options.description }),
    ...(options?.default !== undefined && { default: options.default }),
  });
}
