const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({

    visitorName: {
        type: String,
        required: true
    },

    mobileNumber: {
        type: String,
        required: true
    },

    personToMeet: {
        type: String,
        required: true
    },

    purpose: {
        type: String,
        required: true
    },

    checkInTime: {
        type: Date,
        default: Date.now
    },

    checkOutTime: {
        type: Date
    },

    status: {
        type: String,
        default: "Checked In"
    }

});

const Visitor = mongoose.model("Visitor", visitorSchema);

module.exports = Visitor;