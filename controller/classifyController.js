const genderizeService = require('../services/apiServices');
const { AppError } = require('../utils/errorHandler');

exports.classifyName = async (req, res, next) => {
  try {
    let { name } = req.query;

    if (name === undefined || name === null) {
      throw new AppError('Missing or empty name parameter', 400);
    }

    if (Array.isArray(name) || typeof name !== 'string') {
      throw new AppError('name is not a string', 422);
    }

    const trimmedName = name.trim();
    if (trimmedName === '') {
      throw new AppError('Missing or empty name parameter', 400);
    }

    if (/^\d+$/.test(trimmedName)) {
      throw new AppError('No prediction available for the provided name', 404);
    }

    const prediction = await genderizeService.getGenderPrediction(trimmedName);

    const processedAt = new Date().toISOString();
    const isConfident = (prediction.probability >= 0.7 && prediction.sample_size >= 100);

    res.status(200).json({
      status: 'success',
      data: {
        name: trimmedName,
        gender: prediction.gender,
        probability: prediction.probability,
        sample_size: prediction.sample_size,
        is_confident: isConfident,
        processed_at: processedAt
      }
    });
  } catch (error) {

    next(error);
  }
};