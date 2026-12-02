import { imageAssets } from "../generated/image-assets.ts";

export function lodgeImageProps(src: string): {
  src: string;
  width?: number;
  height?: number;
} {
  const asset = imageAssets[src];
  if (!asset) return { src };
  const versioned = `${src}?v=${asset.v}`;
  if (!asset.w || !asset.h) return { src: versioned };
  return { src: versioned, width: asset.w, height: asset.h };
}
