const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true
    },
    serviceName: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Services', ServiceSchema);