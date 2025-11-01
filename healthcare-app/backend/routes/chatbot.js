const express = require('express');
const router = express.Router();
const chatbotEngine = require('../utils/chatbotEngine');
const ChatMessage = require('../models/ChatMessage');

// @route   POST /api/chatbot/message
// @desc    Process chatbot message
// @access  Public
router.post('/message', async (req, res) => {
  try {
    const { message, sessionId, userId } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Message and sessionId are required' 
      });
    }

    // Save user message
    const userMessage = new ChatMessage({
      sessionId,
      user: userId || null,
      message,
      sender: 'user'
    });
    await userMessage.save();

    // Process message with chatbot engine
    const botResponse = chatbotEngine.processMessage(message);

    // Save bot response
    const botMessage = new ChatMessage({
      sessionId,
      user: userId || null,
      message: botResponse.response,
      sender: 'bot',
      intent: botResponse.intent,
      confidence: botResponse.confidence
    });
    await botMessage.save();

    res.json({
      success: true,
      data: {
        response: botResponse.response,
        intent: botResponse.intent,
        confidence: botResponse.confidence,
        suggestions: botResponse.suggestions,
        timestamp: new Date()
      }
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error processing message',
      error: error.message 
    });
  }
});

// @route   GET /api/chatbot/history/:sessionId
// @desc    Get chat history for a session
// @access  Public
router.get('/history/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = await ChatMessage.find({ sessionId })
      .sort({ timestamp: 1 })
      .limit(100);

    res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching chat history',
      error: error.message 
    });
  }
});

// @route   DELETE /api/chatbot/session/:sessionId
// @desc    Clear chat session
// @access  Public
router.delete('/session/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    await ChatMessage.deleteMany({ sessionId });

    res.json({
      success: true,
      message: 'Chat session cleared'
    });
  } catch (error) {
    console.error('Error clearing session:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error clearing session',
      error: error.message 
    });
  }
});

module.exports = router;
