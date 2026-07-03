const express = require('express');
const router = express.Router();
const { uploadEvent, uploadMiddleware, verifyEvent } = require('../controllers/eventController');

router.post('/', uploadMiddleware, uploadEvent);  // handle files
router.patch('/:id/verify', verifyEvent);

module.exports = router;
