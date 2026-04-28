const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    title: String,
    description: String,
    imageUrl: String,
    donorName: String,
    email: String,
    userId: mongoose.Types.ObjectId,
    phone: String,
    type: { type: String, enum: ['Software', 'Hardware'], required: true }, // Ensure this field is included
    tags: [String],
    location: String,
});

module.exports = mongoose.model('Donation', donationSchema);