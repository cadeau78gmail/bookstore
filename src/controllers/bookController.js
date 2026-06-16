const Book = require('../models/Book');

// Create a new book (POST)
exports.createBook = async (req, res) => {
  try {
    const { title, author, price } = req.body;
    
    // Validate required fields
    if (!title || !author || !price) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, author, and price'
      });
    }

    // Create new book
    const newBook = new Book({
      title,
      author,
      price
    });

    // Save to database
    const savedBook = await newBook.save();
    
    res.status(201).json({
      success: true,
      data: savedBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all books (GET /api/books)
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get one book by ID (GET /api/books/:id)
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    // Return 404 if book not found
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update a book (PUT /api/books/:id)
exports.updateBook = async (req, res) => {
  try {
    const { title, author, price } = req.body;
    
    // Find and update the book
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price },
      {
        new: true,        // Return the updated document
        runValidators: true // Run validation on update
      }
    );
    
    // Return 404 if book not found
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    
    res.status(200).json({
      success: true,
      data: updatedBook
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete a book (DELETE /api/books/:id)
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    
    // Return 404 if book not found
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: deletedBook
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ID'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};