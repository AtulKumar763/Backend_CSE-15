const express = require('express');
const c = require('../controllers/bookController');

const router = express.Router();
router.route('/').post(c.addBook).get(c.getBooks);
router.route('/:id').get(c.getBook).put(c.updateBook).delete(c.deleteBook);

module.exports = router;
