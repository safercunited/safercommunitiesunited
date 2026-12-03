import index from "@/content/assets.generated.json";

export type AssetId = keyof typeof index;
export type ImageRef = { src: string; width: number; height: number };

// Resolves a site image id to its web file and size (src/content/assets.generated.json, built from assets/).
export function asset(id: AssetId | string): ImageRef {
  const entry = (index as Record<string, ImageRef>)[id];
  if (!entry) throw new Error(`Unknown asset: ${id}`);
  return { src: entry.src, width: entry.width, height: entry.height };
}
