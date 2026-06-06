# Replace the Graduation Photos

This folder is where your two gallery photos live. Until you drop in your own
files, the Gallery page will gracefully fall back to high-quality Unsplash
placeholders so the site looks complete out of the box.

## Files the site looks for

- `im2.png` — **first frame ("The Day")**. Should show the graduate in their
  cap and gown, ideally holding the diploma or walking across the stage.
  **Recommended aspect ratio: 4:5 (portrait).** Recommended resolution:
  1200×1500 or larger.
- `im1.png` — **second frame ("The Story")**. A proud or fun moment from the
  journey: a celebration photo, a candid with friends/family, a campus shot,
  anything that makes you smile. **Same 4:5 aspect ratio works best.**

## How to swap them

1. Drop your photos into this folder.
2. Name them exactly `im2.png` and `im1.png` (lowercase, with the `.png`
   extension).
3. Hard-refresh the browser. That's it.

If you'd rather use `.jpg` or `.webp` files, also update the `src=` values in
[`src/pages/GalleryPage.jsx`](../src/pages/GalleryPage.jsx) (search for
`im2` and `im1`).

## Captions

The captions under each photo are configured in
[`src/config.js`](../src/config.js) under the `GALLERY` object — edit the text
to taste.
