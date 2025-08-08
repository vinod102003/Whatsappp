const express = require('express');
const router = express.Router();
const { getConversations } = require('../controllers/conversationsController');

// Get all conversations
router.get('/', getConversations);

module.exports = router;
