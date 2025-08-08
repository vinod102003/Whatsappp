const Message = require('../models/Message');

exports.getConversations = async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$wa_id",
          name: { $first: "$name" },
          lastMessage: { $first: "$text" },
          lastTimestamp: { $first: "$timestamp" },
          lastStatus: { $first: "$status" }
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);

    const formattedConversations = conversations.map(conversation => ({
      _id: conversation._id,
      wa_id: conversation._id,
      name: conversation.name,
      lastMessage: {
        text: conversation.lastMessage,
        timestamp: conversation.lastTimestamp,
        status: conversation.lastStatus
      },
      lastTimestamp: conversation.lastTimestamp
    }));

    res.json(formattedConversations);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: error.message });
  }
};
