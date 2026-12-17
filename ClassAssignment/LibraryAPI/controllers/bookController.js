const Book = require('../models/Book');

// Only these fields can be set by the client
const pickFields = ({ title, author, copies } = {}) => ({ title, author, copies });

// Express 5 passes errors from async functions to the error handler
exports.addBook = async (req, res) => {
  const book = await Book.create(pickFields(req.body));
  res.status(201).json(book);
};

exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.status(200).json(books);
};

exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.status(200).json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  // Change only the fields that were sent, then validate on save
  for (const [key, value] of Object.entries(pickFields(req.body))) {
    if (value !== undefined) book[key] = value;
  }
  await book.save();
  res.status(200).json(book);
};

exports.deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.status(200).json({ message: 'Book deleted successfully' });
};
