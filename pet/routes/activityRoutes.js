const express = require('express');
const router = express.Router()
const activityController = require('../controller/activityController');

router.post('/feed/:id', activityController.feed);

module.exports = router;