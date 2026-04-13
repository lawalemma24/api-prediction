const express = require('express');
const classifyController = require('../controller/classifyController');

const router = express.Router();
router.get('/classify', classifyController.classifyName);

module.exports = router;