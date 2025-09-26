const express = require('express');
const app = express();
const ticketRoutes = require('./routes/ticketRoutes');

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/tickets', ticketRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
