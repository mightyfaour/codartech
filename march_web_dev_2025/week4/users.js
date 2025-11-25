const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.send('All users'));
router.post('/', (req, res) => res.send('Add a new user'));
router.get('/:id', (req, res) => res.send(`User ID: ${req.params.id}`));

module.exports = router;