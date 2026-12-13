# #048 Image Compressor — Intermediate

Real image compression that runs entirely in your browser using the Canvas API. No upload, no server, no external assets — your image never leaves the device.

## Features
- Drag-and-drop or click-to-choose upload (JPG, PNG, WebP, GIF, BMP), 25 MB limit with clear error messages for non-images, empty files, and oversize files
- "Generate sample image" button that draws a test photo locally so you can try it without a file
- Output format: JPEG, WebP, or PNG
- Quality slider (5–100%), resize slider (10–100%), and max-width cap in pixels
- Before / after previews with dimensions and exact byte sizes, saved amount, saving percentage, and compression ratio
- One-click download of the compressed file with a sensible filename
- Warning when the output would be larger than the original
- Settings and a compression history (file name, sizes, date — not the images) persist in `localStorage`

## How to run
Open `index.html` in any modern browser. It works from `file://` with no internet connection.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, Canvas 2D (`drawImage`, `toBlob`), `FileReader`, `localStorage`. No CDN, no libraries, no network calls.

## Honest limits
- Compression quality depends on the browser's built-in encoder; results vary slightly between browsers.
- PNG is lossless, so the quality slider has no effect on PNG output (resize still works).
- Animated GIFs compress to a single still frame; EXIF metadata (camera, GPS, orientation) is stripped, and very tall/wide images may hit browser canvas size limits.
- History stores metadata only — compressed images are not saved, so download before closing if you want to keep one.

Built by MITHAIGHAR TOUFIQ
