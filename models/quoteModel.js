
const mongoose = require("mongoose");

// Quote Schema
const quoteSchema = new mongoose.Schema({

    quote: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        default: "Unknown",
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

// Create Quote Model
const Quote = mongoose.model("Quote", quoteSchema);

// Export Model
module.exports = Quote;
