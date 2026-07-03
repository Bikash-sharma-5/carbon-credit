const express = require('express');
const { mintToken } = require('../controllers/tokenController');
const router = express.Router();

router.post('/', mintToken);

module.exports = router;
