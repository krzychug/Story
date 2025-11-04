const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp|tiff|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Serve static files
app.use(express.static('public'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Main endpoint to remove metadata
app.post('/remove-metadata', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log(`Processing file: ${req.file.originalname}, size: ${req.file.size} bytes`);

    // Use sharp to process the image and strip all metadata
    // This removes EXIF, IPTC, XMP, ICC profiles, and other metadata including C2PA/JUMBF
    const processedImage = await sharp(req.file.buffer)
      .rotate() // Auto-rotate based on EXIF orientation before stripping
      .withMetadata({
        // Remove all metadata by not passing any
      })
      .toBuffer({ resolveWithObject: true });

    // Actually, we want to remove ALL metadata, so let's not use withMetadata at all
    const cleanImage = await sharp(req.file.buffer)
      .rotate() // Auto-rotate based on EXIF orientation
      .toBuffer();

    // Determine the output format based on the original file
    const originalExt = path.extname(req.file.originalname).toLowerCase();
    const cleanFilename = `clean_${req.file.originalname}`;

    // Set appropriate content type
    let contentType = 'image/jpeg';
    if (originalExt === '.png') contentType = 'image/png';
    else if (originalExt === '.webp') contentType = 'image/webp';
    else if (originalExt === '.gif') contentType = 'image/gif';
    else if (originalExt === '.tiff' || originalExt === '.tif') contentType = 'image/tiff';

    console.log(`Successfully processed ${req.file.originalname}. Original size: ${req.file.size}, Clean size: ${cleanImage.length}`);

    // Send the cleaned image back
    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${cleanFilename}"`,
      'Content-Length': cleanImage.length
    });

    res.send(cleanImage);

  } catch (error) {
    console.error('Error processing image:', error);
    res.status(500).json({
      error: 'Failed to process image',
      details: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Photo Metadata Remover server running on http://localhost:${PORT}`);
  console.log(`Upload photos to remove all metadata including EXIF, C2PA, and JUMBF data`);
});
