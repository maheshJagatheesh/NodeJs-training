require('dotenv').config();
const express = require('express');
const app = express();

const db = require('./models');

app.use(express.json());

// Routes
app.use('/api', require('./routes'));

// DB Sync
db.sequelize.sync().then(() => {
  console.log('Database connected');
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});