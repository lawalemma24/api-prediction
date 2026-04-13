const axios = require('axios');
const { AppError } = require('../utils/errorHandler');

const GENDERIZE_API_URL = 'https://api.genderize.io';

exports.getGenderPrediction = async (name) => {
  const url = `${GENDERIZE_API_URL}/?name=${encodeURIComponent(name)}`;

  try {
    
    const response = await axios.get(url, {
      timeout: 3500, 
      validateStatus: null 
    });

    if (response.status !== 200) {
      throw new AppError('Genderize API returned an error', 502);
    }

    const data = response.data;
    console.log('Genderize API response:', data); // Debug log

    if (!data.gender || data.count === 0) {
      throw new AppError('No prediction available for the provided name', 404);
    }

    return {
      gender: data.gender,
      probability: data.probability,
      sample_size: data.count   
        };
  } catch (error) {
    
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      throw new AppError('Upstream API timeout', 502);
    }
    if (error.response) {
      
      throw new AppError('Genderize API returned an error', 502);
    } else if (error.request) {
      
      throw new AppError('Failed to reach Genderize API', 502);
    } else {
      
      throw new AppError('Upstream service unavailable', 502);
    }
  }
};