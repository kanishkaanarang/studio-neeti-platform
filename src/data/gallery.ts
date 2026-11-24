export type GalleryItem = {
  id: string;
  caption: string;
  mediaType: "image" | "video";
  url?: string; // image URL; empty means show a placeholder tile
  permalink: string; // link to the original Instagram post
};

export const INSTAGRAM_URL = "https://www.instagram.com/studio.neeti/";

// Placeholder items. Later this list will be filled automatically
// from the Instagram API instead of being typed here.
export const galleryItems: GalleryItem[] = Array.from({ length: 8 }, (_, i) => ({
  id: `placeholder-${i + 1}`,
  caption: "Studio Neeti",
  mediaType: "image",
  permalink: INSTAGRAM_URL,
}));
