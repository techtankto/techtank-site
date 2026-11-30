export interface InstagramPostMedia {
  type: "image" | "video";
  path: string;
}

export interface InstagramPost {
  caption: string;
  date?: string;
  shortcode?: string;
  // Instagram media id. Stored as a string: the real values exceed
  // Number.MAX_SAFE_INTEGER, so a numeric literal would silently lose precision.
  pk?: string;
  createdAtRaw?: number;
  featured?: boolean;
  /** Visual description for the post's cover video (WCAG 1.2.1). */
  videoDescription?: string;
  /** CSS object-position for the cover crop, when the default centre crop hides something. */
  coverPosition?: string;
  media: InstagramPostMedia[];
}
