const express = require('express');
const router = express.Router();
const { getMessages, sendMessage } = require('../controllers/messagesController');

// Get messages for a specific wa_id
router.get('/:wa_id', getMessages);

// Send new message
router.post('/', sendMessage);

module.exports = router;
