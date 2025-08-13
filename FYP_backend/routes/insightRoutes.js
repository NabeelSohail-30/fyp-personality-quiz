// routes/insightRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const {
  analyzeTextEmotion,
  analyzeImageToTextEmotion,
  analyzeFile,
} = require('../controllers/insightController');

// Route for text-based input
router.post('/analyze-text', analyzeTextEmotion);

// Route for image-based input
router.post('/analyze-image', upload.single('image'), analyzeImageToTextEmotion);

//Route for file-based input
router.post('/analyze-file',analyzeFile);


module.exports = router;

//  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