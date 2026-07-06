const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, default: 'Open' },
    priority: { type: String, default: 'medium' },
    createdBy: { type: String },
}, { timestamps: true }); 

module.exports = mongoose.model('Ticket', ticketSchema);