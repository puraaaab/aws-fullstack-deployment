const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Built-in proxy routing traffic directly to the Flask container
app.get('/api/status', async (req, res) => {
    try {
        const response = await fetch('http://127.0.0.1:5000/api/status');
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Proxy connection to Flask container failed", message: error.message });
    }
});

app.listen(3000, () => console.log('Frontend container listening on port 3000'));
