const mongoose = require('mongoose');

const createIndexes = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log('Waiting for MongoDB connection...');
      await new Promise(resolve => {
        mongoose.connection.once('connected', resolve);
      });
    }

    const collection = mongoose.connection.collection('processed_messages');
    await collection.createIndexes([
      { key: { wa_id: 1 } },
      { key: { timestamp: -1 } },
      { key: { status: 1 } }
    ]);
    console.log('MongoDB indexes created successfully');
  } catch (error) {
    console.error('Error creating MongoDB indexes:', error);
  }
};

module.exports = {
  createIndexes
};
