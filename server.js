const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Home route
app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to CloudQA!</h1>
        <p>Our DevOps learning project is running successfully.</p>
        <p>Application: CloudQA</p>
    `);
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        application: 'CloudQA'
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`CloudQA is running on port ${PORT}`);
});