const Message = require('../models/Message');

const sampleConversations = [
  {
    wa_id: "919937320320",
    name: "Ravi Kumar",
    messages: [
      {
        text: "Hi, I'd like to know more about your services.",
        from_me: false,
        timestamp: Date.now() - 3600000
      },
      {
        text: "Hello! I'd be happy to help you with our services. What specific information are you looking for?",
        from_me: true,
        timestamp: Date.now() - 3500000
      },
      {
        text: "I'm interested in your web development services.",
        from_me: false,
        timestamp: Date.now() - 3400000
      }
    ]
  },
  {
    wa_id: "919876543210",
    name: "Priya Sharma",
    messages: [
      {
        text: "Can you send me the project timeline?",
        from_me: false,
        timestamp: Date.now() - 7200000
      },
      {
        text: "Sure! I'll send you the detailed timeline by tomorrow morning.",
        from_me: true,
        timestamp: Date.now() - 7100000
      }
    ]
  },
  {
    wa_id: "919876543211",
    name: "Amit Patel",
    messages: [
      {
        text: "The website looks great! When can we launch?",
        from_me: false,
        timestamp: Date.now() - 10800000
      },
      {
        text: "Thank you! We can launch next week. I'll send you the deployment details.",
        from_me: true,
        timestamp: Date.now() - 10700000
      },
      {
        text: "Perfect! Looking forward to it.",
        from_me: false,
        timestamp: Date.now() - 10600000
      }
    ]
  }
];

async function seedDatabase() {
  try {
    console.log('Seeding database with sample conversations...');
    
    for (const conversation of sampleConversations) {
      for (const messageData of conversation.messages) {
        const message = new Message({
          wa_id: conversation.wa_id,
          name: conversation.name,
          text: messageData.text,
          status: "sent",
          timestamp: messageData.timestamp,
          type: "message",
          from_me: messageData.from_me,
          id: `${conversation.wa_id}_${messageData.timestamp}`
        });
        
        await message.save();
      }
    }
    
    console.log('Database seeded successfully with sample conversations');
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
}

module.exports = { seedDatabase };
