const express = require('express');
const app = express();
const cors = require('cors');
const authRoutes = require('./routes/auth.rotes');
const authMiddleware = require('./middleware/auth.middleware');


app.use(express.json());
app.use(cors());
app.use("/api/auth",authMiddleware, authRoutes )


app.get('/', (req, res) => {
    res.send('Hello World!');
});

module.exports = app