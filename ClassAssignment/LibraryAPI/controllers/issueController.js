const mongoose = require('mongoose');
const Book = require('../models/Book');
const Issue = require('../models/Issue');

exports.issueBook = async (req, res) => {
  const { studentName, bookId } = req.body || {};
  const issue = new Issue({ studentName, bookId });
  await issue.validate();

  // Check and decrease in one step, so two requests cannot take the last copy
  const book = await Book.findOneAndUpdate(
    { _id: issue.bookId, copies: { $gte: 1 } },
    { $inc: { copies: -1 } }
  );

  if (!book) {
    const exists = await Book.exists({ _id: issue.bookId });
    if (!exists) return res.status(404).json({ message: 'Book not found' });
    return res.status(400).json({ message: 'No copies available' });
  }

  try {
    await issue.save();
  } catch (error) {
    await Book.updateOne({ _id: issue.bookId }, { $inc: { copies: 1 } });
    throw error;
  }
  res.status(201).json(issue);
};

exports.getIssues = async (req, res) => {
  const issues = await Issue.find().populate('bookId');
  res.status(200).json(issues);
};

exports.returnBook = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  // Only an "Issued" record can change to "Returned"
  const issue = await Issue.findOneAndUpdate(
    { _id: id, status: 'Issued' },
    { status: 'Returned' },
    { returnDocument: 'after' }
  );

  if (!issue) {
    const exists = await Issue.exists({ _id: id });
    if (!exists) return res.status(404).json({ message: 'Issue record not found' });
    return res.status(400).json({ message: 'Book already returned' });
  }

  await Book.updateOne({ _id: issue.bookId }, { $inc: { copies: 1 } });
  res.status(200).json(issue);
};
