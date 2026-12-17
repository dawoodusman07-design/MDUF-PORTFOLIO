/*
  The About portrait, in one place so the photo can be swapped here alone.
  Files: `${base}-${w}.avif` and `.webp` for each width. width/height are the
  files' own pixel size (used for the aspect ratio, so nothing shifts).
*/
export const ABOUT_PHOTO = {
  base: "/images/dawood-cutout",
  widths: [420, 640] as const,
  width: 420,
  height: 420,
  alt: "Muhammad Dawood Usman Farooq",
};
