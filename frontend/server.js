const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 80;

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        service: "frontend"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});