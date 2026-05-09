const express = require("express");
const bodyParser = require("body-parser");
const QRCode = require("qrcode");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

// API to generate QR code
app.post("/generate", async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text is required" });
    }

    try {
        const qr = await QRCode.toDataURL(text);
        res.json({ qr });
    } catch (err) {
        res.status(500).json({ error: "Failed to generate QR code" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});