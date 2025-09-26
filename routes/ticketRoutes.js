const express = require('express');
const router = express.Router();

// Sample ticket route
router.get('/tickets', (req, res) => {
    res.json({ message: 'List of tickets' });
});

module.exports = router;
