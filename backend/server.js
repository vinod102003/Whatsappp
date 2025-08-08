const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const Message = require("./models/Message");
const conversationsRoutes = require("./routes/conversations");
const messagesRoutes = require("./routes/messages");
const { seedDatabase } = require("./utils/seedData");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/whatsapp-clone";
const PORT = process.env.PORT || 5000;

app.use("/api/conversations", conversationsRoutes);
app.use("/api/messages", messagesRoutes);

// Increase Node.js memory limit
const v8 = require('v8');
v8.setFlagsFromString('--max-old-space-size=4096');

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(async () => {
    console.log("Connected to MongoDB");
    await require('./utils/db').createIndexes();
    
    // Check if database is empty and seed with sample data
    const messageCount = await Message.countDocuments();
    if (messageCount === 0) {
      console.log("Database is empty, seeding with sample data...");
      await seedDatabase();
    } else {
      console.log(`Database contains ${messageCount} messages`);
    }
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });

// Legacy routes for backward compatibility
app.get("/conversations", async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$wa_id",
          name: { $first: "$name" },
          lastMessage: { $first: "$text" },
          lastTimestamp: { $first: "$timestamp" },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);
    res.json(conversations);
  } catch (error) {
    console.error("Error fetching conversations:", error);
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
});

app.get("/messages/:wa_id", async (req, res) => {
  try {
    const messages = await Message.find({ wa_id: req.params.wa_id })
      .sort({ timestamp: 1 })
      .exec();
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.post("/messages", async (req, res) => {
  try {
    const { wa_id, name, text } = req.body;
    if (!wa_id || !text) {
      return res.status(400).json({ error: "wa_id and text are required" });
    }

    const message = new Message({
      wa_id,
      name: name || wa_id,
      text,
      status: "sent",
      timestamp: new Date(),
      type: "message",
      from_me: true,
    });

    await message.save();
    res.status(201).json(message);
  } catch (error) {
    console.error("Error creating message:", error);
    res.status(500).json({ error: "Failed to create message" });
  }
});
