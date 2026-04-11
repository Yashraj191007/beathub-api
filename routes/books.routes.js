const express = require('express');
const router = express.Router();
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

// Mock database for demonstration (replace with MongoDB model in production)
let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', publishedYear: 1925 },
  { id: 2, title: '1984', author: 'George Orwell', publishedYear: 1949 },
];

let nextId = 3;

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - author
 *         - publishedYear
 *       properties:
 *         id:
 *           type: integer
 *           description: The book's unique identifier
 *           example: 1
 *         title:
 *           type: string
 *           description: The title of the book
 *           example: "The Great Gatsby"
 *         author:
 *           type: string
 *           description: The author of the book
 *           example: "F. Scott Fitzgerald"
 *         publishedYear:
 *           type: number
 *           description: The year the book was published
 *           example: 1925
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books
 *     description: Retrieve a list of all books in the database
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: A list of books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 *       500:
 *         description: Server error
 */
router.get('/', (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const paginatedBooks = books.slice(skip, skip + limit);

  res.json({
    success: true,
    data: paginatedBooks,
    pagination: buildPaginationMeta({
      total: books.length,
      page,
      limit,
    }),
  });
});

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Create a new book
 *     description: Add a new book to the database
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *           example:
 *             title: "To Kill a Mockingbird"
 *             author: "Harper Lee"
 *             publishedYear: 1960
 *     responses:
 *       201:
 *         description: Book created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Bad request - missing required fields
 *       500:
 *         description: Server error
 */
router.post('/', (req, res) => {
  const { title, author, publishedYear } = req.body;

  if (!title || !author || !publishedYear) {
    return res.status(400).json({
      error: 'Missing required fields: title, author, and publishedYear',
    });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
    publishedYear,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Update a book by ID
 *     description: Update the details of a specific book
 *     tags: [Books]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the book to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *           example:
 *             title: "The Great Gatsby (Revised Edition)"
 *             author: "F. Scott Fitzgerald"
 *             publishedYear: 1925
 *     responses:
 *       200:
 *         description: Book updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Book not found
 *       500:
 *         description: Server error
 */
router.put('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const { title, author, publishedYear } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;
  if (publishedYear) book.publishedYear = publishedYear;

  res.json(book);
});

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book by ID
 *     description: Remove a specific book from the database
 *     tags: [Books]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the book to delete
 *     responses:
 *       200:
 *         description: Book deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Book deleted successfully"
 *       404:
 *         description: Book not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex((b) => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json({
    message: 'Book deleted successfully',
    deletedBook: deletedBook[0],
  });
});

module.exports = router;
