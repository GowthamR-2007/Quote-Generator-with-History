
// DOM Elements
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");

const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const refreshHistoryBtn = document.getElementById("refreshHistoryBtn");

const historyList = document.getElementById("historyList");

// Backend API URL
const API_URL = "";

// Generate Random Quote
async function generateQuote() {
    try {
        newQuoteBtn.disabled = true;
        newQuoteBtn.textContent = "Loading...";

        const response = await fetch(`${API_URL}/api/quote`);

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        quoteText.textContent = data.quote.quote;
        quoteAuthor.textContent = `— ${data.quote.author}`;

        // Refresh History
        loadHistory();

    } catch (error) {
        console.error("Quote Error:", error);
        quoteText.textContent = "Unable to load quote. Please try again.";
        quoteAuthor.textContent = "— Error";
    } finally {
        newQuoteBtn.disabled = false;
        newQuoteBtn.textContent = "New Quote";
    }
}

// Copy Quote
async function copyQuote() {
    const quote = quoteText.textContent;
    const author = quoteAuthor.textContent;

    if (!quote || quote === "Click the button to generate a quote.") {
        alert("Please generate a quote first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(`${quote}\n${author}`);

        copyBtn.textContent = "Copied!";

        setTimeout(() => {
            copyBtn.textContent = "Copy Quote";
        }, 1500);

    } catch (error) {
        alert("Unable to copy quote.");
    }
}

// Load Quote History
async function loadHistory() {
    try {
        historyList.innerHTML = "<p class='empty'>Loading history...</p>";

        const response = await fetch(`${API_URL}/api/history`);

        if (!response.ok) {
            throw new Error("Failed to load history");
        }

        const data = await response.json();

        historyList.innerHTML = "";

        if (data.history.length === 0) {
            historyList.innerHTML =
                "<p class='empty'>No quotes available yet.</p>";
            return;
        }

        data.history.forEach((item) => {
            const historyItem = document.createElement("div");
            historyItem.className = "history-item";

            const quote = document.createElement("p");
            quote.textContent = `"${item.quote}"`;

            const author = document.createElement("h4");
            author.textContent = `— ${item.author}`;

            historyItem.appendChild(quote);
            historyItem.appendChild(author);

            historyList.appendChild(historyItem);
        });

    } catch (error) {
        console.error("History Error:", error);
        historyList.innerHTML =
            "<p class='empty'>Unable to load quote history.</p>";
    }
}

// Button Events
newQuoteBtn.addEventListener("click", generateQuote);

copyBtn.addEventListener("click", copyQuote);

refreshHistoryBtn.addEventListener("click", loadHistory);

// Load History When Website Opens
document.addEventListener("DOMContentLoaded", loadHistory);
