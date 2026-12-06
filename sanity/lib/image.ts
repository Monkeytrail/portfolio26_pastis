import { createImageUrlBuilder } from '@sanity/image-url';
import { client } from './client';

const builder = createImageUrlBuilder(client);

export function urlForImage(source: any) {
  if (!source?.asset) return null;
  return builder.image(source).auto('format').fit('max').url();
}

// Fixed-ratio crop around the hotspot set in the Studio. Without a hotspot it centres a bit
// above the middle, where faces usually are in a portrait.
export function urlForImageCrop(source: any, width: number, height: number) {
  if (!source?.asset) return null;
  const image = builder.image(source).width(width).height(height).fit('crop').auto('format');
  return (source.hotspot ? image : image.crop('focalpoint').focalPoint(0.5, 0.42)).url();
}

// 1200×630 crop for link previews (Open Graph / social cards).
export function ogImageUrl(source: any) {
  if (!source?.asset) return null;
  return builder.image(source).width(1200).height(630).fit('crop').auto('format').url();
}
