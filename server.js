const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allows the Chrome Extension to talk to this server
app.use(express.json());

let leaderboard = {}; // This stores data in memory (resets if server restarts)

// Route to update a user's count
app.post('/update', (req, res) => {
    const { name, count } = req.body;
    if (name) {
        leaderboard[name] = count;
        console.log(`Updated ${name}: ${count} words`);
        res.status(200).send({ success: true });
    } else {
        res.status(400).send({ error: "Name required" });
    }
});

// Route to get the full leaderboard
app.get('/leaderboard', (req, res) => {
    res.json(leaderboard);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));