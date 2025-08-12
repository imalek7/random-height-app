const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

let submissions = [];

app.post("/submit", (req, res) => {
    const { name, fullname } = req.body;
    if (!name || !fullname) {
        return res.status(400).json({ error: "الرجاء إدخال الاسم والاسم الرباعي" });
    }
    const randomHeight = (Math.random() * (200 - 140) + 140).toFixed(2);
    submissions.push({ name, fullname, height: randomHeight });
    res.json({ height: randomHeight });
});

app.get("/admin", (req, res) => {
    const adminKey = req.query.key;
    if (adminKey !== process.env.ADMIN_KEY) {
        return res.status(403).send("غير مسموح");
    }
    res.json(submissions);
});

// ===== التعديل المهم للـ Railway =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
