const mongoose = require('mongoose')


const messageSchema = new mongoose.Schema({
    donationId: String,
    senderId: String,
    senderEmail: String,
    senderName: String,
    message: String,
    timestamp: { type: Date, default: Date.now },
});

const Message = mongoose.model('Message', messageSchema);
module.exports = Message
  