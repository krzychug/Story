# Photo Metadata Remover

A simple web application that removes all metadata from photos, including EXIF, C2PA, JUMBF, and other embedded data.

## Features

- 🔒 **Privacy-focused**: All processing happens server-side, nothing is stored
- 🎯 **Complete metadata removal**: Removes EXIF, IPTC, XMP, ICC profiles, C2PA, and JUMBF data
- 🖼️ **Multiple formats**: Supports JPG, PNG, WebP, TIFF, and GIF
- 📱 **Modern UI**: Clean, responsive interface with drag-and-drop support
- ⚡ **Fast processing**: Efficient image processing with Sharp library

## What is C2PA/JUMBF?

- **C2PA** (Coalition for Content Provenance and Authenticity): A standard for embedding provenance and authenticity data in media files
- **JUMBF** (JPEG Universal Metadata Box Format): A format for storing metadata in JPEG files, often used by AI image generators

This tool removes all such metadata to ensure your photos contain no embedded information.

## Installation

1. Install Node.js (v14 or higher)

2. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Upload a photo using drag-and-drop or file selection

4. Click "Remove Metadata" to process the image

5. Download the cleaned image automatically

## How It Works

The application uses the Sharp library to:
1. Load the uploaded image
2. Auto-rotate based on EXIF orientation (if present)
3. Re-encode the image without any metadata
4. Serve the cleaned image for download

This process removes:
- EXIF data (camera settings, GPS location, timestamps)
- IPTC data (copyright, keywords, descriptions)
- XMP data (Adobe metadata)
- ICC color profiles
- C2PA/JUMBF provenance data
- Any other embedded metadata

## Technical Stack

- **Backend**: Node.js + Express
- **Image Processing**: Sharp (high-performance image processing library)
- **File Upload**: Multer
- **Frontend**: Vanilla HTML/CSS/JavaScript

## Security Notes

- Files are processed in memory and immediately discarded
- No data is stored on the server
- Maximum file size: 50MB
- Only image files are accepted

## License

MIT
