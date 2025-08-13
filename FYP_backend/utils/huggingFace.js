const axios = require('axios');

const analyzeTextWithAI = async (text) => {
  const response = await axios.post(
    'https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base',
    { inputs: text },
    {
      headers: {
         'Authorization': `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  );
  return response.data;
};

module.exports = analyzeTextWithAI;
