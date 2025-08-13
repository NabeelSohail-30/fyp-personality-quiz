const pdfParse = require('pdf-parse');
const { Document } = require('docx-parser'); // or use mammoth

// Parse PDF buffer
const pdfParseBuffer = async (buffer) => {
  const data = await pdfParse(buffer);
  return data.text;
};

// Parse DOCX buffer
const docxToText = async (buffer) => {
  const mammoth = require('mammoth');
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
};

module.exports = { pdfParseBuffer, docxToText };
