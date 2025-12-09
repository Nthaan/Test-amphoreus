const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Serve static files FIRST
app.use(express.static("public"));

// Simple logger
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Homepage (HTML)
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// API endpoint
app.get("/api/info", (req, res) => {
    res.json({
        status: "running",
        message: "Your Railway app is alive!",
        timestamp: Date.now(),
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});
