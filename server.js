
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Quote = require("./models/quoteModel");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/api/test", (req, res) => {
    console.log("Test API called");

    res.status(200).json({
        success: true,
        message: "Quote Generator API is Running!"
    });
});

// Generate Random Quote and Save to MongoDB
app.get("/api/quote", async (req, res) => {
    try {
        console.log("Fetching random quote...");

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("External API request failed");
        }

        const data = await response.json();

        const newQuote = new Quote({
            quote: data.quote,
            author: data.author
        });

        await newQuote.save();

        console.log("Quote saved successfully");

        res.status(200).json({
            success: true,
            message: "Quote fetched and saved successfully",
            quote: newQuote
        });

    } catch (error) {
        console.error("Quote Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch quote",
            error: error.message
        });
    }
});

// Get All Saved Quotes
app.get("/api/history", async (req, res) => {
    try {
        const history = await Quote.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            total: history.length,
            history: history
        });

    } catch (error) {
        console.error("History Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch quote history",
            error: error.message
        });
    }
});

// Frontend Static Files
app.use(express.static("public"));

// Handle Unknown Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Start Server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Available API Routes:");
            console.log("GET /api/test");
            console.log("GET /api/quote");
            console.log("GET /api/history");
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}

startServer();
