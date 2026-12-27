<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=048%20IMAGE%20COMPRESSOR%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Real%20in-browser%20image%20compression%20with%20Canvas&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=%22Generate%20sample%20image%22%20button%20that%20draws%20a%20test%20photo%20local;Output%20format%3A%20JPEG%2C%20WebP%2C%20or%20PNG;Quality%20slider%20%285%E2%80%93100%25%29%2C%20resize%20slider%20%2810%E2%80%93100%25%29%2C%20and%20max-wi)](https://github.com/mithaighar-toufiq/048-image-compressor)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/048-image-compressor?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Real in-browser image compression with Canvas

## Features

| Feature | Details |
|---|---|
| **Feature** | "Generate sample image" button that draws a test photo locally so you can try it without a file |
| **Output format** | Output format: JPEG, WebP, or PNG |
| **Feature** | Quality slider (5–100%), resize slider (10–100%), and max-width cap in pixels |
| **Feature** | Before / after previews with dimensions and exact byte sizes, saved amount, saving percentage, and compression ratio |
| **Feature** | One-click download of the compressed file with a sensible filename |
| **Feature** | Warning when the output would be larger than the original |
| **Feature** | Settings and a compression history (file name, sizes, date — not the images) persist in localStorage |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[048 Image Compressor — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
