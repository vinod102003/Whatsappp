const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  wa_id: String,
  name: String,
  text: String,
  id: String,
  status: String,
  timestamp: Number,
  type: String,
  from_me: Boolean, // true = business/api/you; false = customer
});

module.exports = mongoose.model("Message", MessageSchema, "processed_messages");
