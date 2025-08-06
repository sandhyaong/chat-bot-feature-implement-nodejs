const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const Chat = require('./model/chat');

// 
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/chatbot', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log('MongoDB connection error:', err));

// 
const app = express();
app.use(cors());
app.use(bodyParser.json());

// A basic route to check server status
app.get('/', (req, res) => {
    res.send('Chatbot server is running');
});

// Route to handle chatbot messages
// app.post('/api/chat', (req, res) => {
//     const userMessage = req.body.message;

//     // Basic response logic (can be replaced with AI/NLP processing)
//     let botResponse;
//     if (userMessage.toLowerCase().includes('hello')) {
//         botResponse = 'Hello! How can I help you today?';
//     } else if (userMessage.toLowerCase().includes('bye')) {
//         botResponse = 'Goodbye! Have a great day!';
//     } else {
//         botResponse = "I'm here to help, but I didn't understand that. Can you try rephrasing?";
//     }

//     res.json({ response: botResponse });
// });
app.post('/api/chat', async (req, res) => {
    const userMessage = req.body.message;
  
    // Basic bot response logic (you can expand this to use NLP libraries or APIs)
    let botResponse;
    if (userMessage.toLowerCase().includes('hello')) {
      botResponse = 'Hello! How can I help you today?';
    } else if (userMessage.toLowerCase().includes('bye')) {
      botResponse = 'Goodbye! Have a great day!';
    } else {
      botResponse = "I'm here to help, but I didn't understand that. Can you try rephrasing?";
    }
  
    // Save the message and response to the database
    try {
      const chat = new Chat({ userMessage, botResponse });
      await chat.save();
  
      res.json({ response: botResponse });
    } catch (error) {
      console.error('Error saving chat to database:', error);
      res.status(500).json({ error: 'Failed to save chat' });
    }
  });
//   History
// app.get('/api/chat/history', async (req, res) => {
//     try {
//         const chats = await Chat.find().sort({ timestamp: 1 });
//         res.json(chats);
//     } catch (error) {
//         console.error('Error retrieving chat history:', error);
//         res.status(500).json({ error: 'Failed to retrieve chat history' });
//     }
// });
app.get('/api/chat/history', async (req, res) => {
    console.log("GET /api/chat/history endpoint hit"); // Add this line
    try {
        const chats = await Chat.find().sort({ timestamp: 1 });
        res.json(chats);
    } catch (error) {
        console.error('Error retrieving chat history:', error);
        res.status(500).json({ error: 'Failed to retrieve chat history' });
    }
});


    

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
