// server.js (Optional Backend Pipeline Architecture)
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const PORT = 5000;

// Connect to local MongoDB Database for tracking download analytics metrics
mongoose.connect('mongodb://localhost:27017/portfolioDB', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("MongoDB connection built perfectly for major tracking pipelines."))
    .catch(err => console.error("Database bypass error:", err));

// MongoDB Analytics Schema for Portfolio Tracking
const DownloadLogSchema = new mongoose.Schema({
    fileName: String,
    downloadedAt: { type: Date, default: Date.now },
    ipAddress: String
});
const DownloadLog = mongoose.model('DownloadLog', DownloadLogSchema);

// Serves the static frontend compilation directories (html, css, app.js)
app.use(express.static(path.join(__dirname, 'public')));

// SECURE EXPRESS BACKEND RESUME FILE DOWNLOAD ENGINE
app.get('/api/download/resume', async (req, res) => {
    const filePath = path.join(__dirname, 'uploads', 'resume.pdf');
    
    // Log details into MongoDB asynchronously before rendering stream pipe download action
    try {
        await DownloadLog.create({ fileName: 'resume.pdf', ipAddress: req.ip });
    } catch(err) { console.log("DB Log update pass omitted"); }

    res.download(filePath, 'YourName_Resume.pdf');
});

// SECURE EXPRESS CERTIFICATE DOWNLOAD ENGINE ROUTE
app.get('/api/download/certificates/:filename', async (req, res) => {
    const certFilename = req.params.filename;
    const filePath = path.join(__dirname, 'uploads', certFilename);

    // Track analytics metric capture configuration inside database
    try {
        await DownloadLog.create({ fileName: certFilename, ipAddress: req.ip });
    } catch(err) { console.log("DB Log update pass omitted"); }

    res.download(filePath, certFilename);
});

app.listen(PORT, () => console.log(`Major Project Full-Stack Hub running cleanly at http://localhost:${PORT}`));