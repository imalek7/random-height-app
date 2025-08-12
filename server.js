const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';

let userData = [];

app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/save', (req, res) => {
    const { name, fullname, randomHeight } = req.body;
    userData.push({ name, fullname, randomHeight });
    res.sendStatus(200);
});

app.get('/data', (req, res) => {
    if(req.query.key === ADMIN_KEY) {
        res.json(userData);
    } else {
        res.sendStatus(403);
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
