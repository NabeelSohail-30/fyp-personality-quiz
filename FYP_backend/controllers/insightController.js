const axios = require('axios');
const fs = require('fs');
const Tesseract = require('tesseract.js');
const Busboy = require('busboy');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');


// TEXT-BASED ANALYSIS (unchanged)
const analyzeTextEmotion = async (req, res) => {
  const userInput = req.body.text;
  if (!userInput) {
    return res.status(400).json({ error: 'Text is required in body' });
  }

  try {
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base',
      { inputs: userInput },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
        },
      }
    );

    res.json({
      Text : userInput,
      textAnalysis : response.data
    });
  } catch (error) {
    console.error('Error calling Hugging Face:', error.message);
    res.status(500).json({ error: 'Failed to analyze text' });
  }
};

// IMAGE-BASED ANALYSIS (unchanged)
const analyzeImageToTextEmotion = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Image file is required' });
  }

  try {
    const imagePath = req.file.path;

    // Step 1: Extract text from image using OCR
    const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
    const cleanedText = text.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();

    if (!cleanedText || cleanedText.length === 0) {
      fs.unlinkSync(imagePath);
      return res.status(400).json({ error: 'No readable text found in image' });
    }

    // Step 2: Analyze extracted text using Hugging Face text model
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base',
      { inputs: cleanedText },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
        },
      }
    );

    fs.unlinkSync(imagePath); // delete uploaded image after processing
    res.json({
      extractedText: cleanedText,
      emotionAnalysis: response.data,
    });
  } catch (error) {
    console.error('Error during image-to-text emotion analysis:', error.message);
    res.status(500).json({ error: 'Failed to analyze image text' });
  }
};

// FILE-BASED ANALYSIS (.pdf or .docx) - 

const analyzeFile = (req, res) => {
   
};


module.exports = {
  analyzeTextEmotion,
  analyzeImageToTextEmotion,
  analyzeFile
};
