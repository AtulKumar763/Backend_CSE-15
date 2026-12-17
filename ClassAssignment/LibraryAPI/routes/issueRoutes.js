const express = require('express');
const c = require('../controllers/issueController');

const router = express.Router();
router.route('/').post(c.issueBook).get(c.getIssues);
router.put('/:id/return', c.returnBook);

module.exports = router;
