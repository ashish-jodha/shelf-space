const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Book = require('../models/book');

router.get('/' , async(req , res) => {
    const allBooks = await Book.find({});
    res.json(allBooks);
})

router.get('/:id' , async(req , res) => {
    const {id} = req.params;

    const book = await Book.findById(id);
    if (!book) return res.status(404).json({error: "Book Not Found"});

    res.status(200).json(book);
})

router.post('/' , async(req , res) => {
    const newBook = new Book(req.body);
    await newBook.save();

    res.status(201).json({message: "Book Successfully Added" , book: newBook});
})

router.put('/:id' , async(req , res) => {
    const {id} = req.params;

    const updatedBook = await Book.findByIdAndUpdate(id , req.body , {new: true , runValidators: true});
    if (!updatedBook) return res.status(404).json({error: "Book Not Found"});

    res.status(200).json({message: "Details Successfully Updated" , book: updatedBook});
})

router.delete('/:id' , async(req , res) => {
    const {id} = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) return res.status(404).json({error: "Book Not Found"});

    res.status(200).json({message: "Book Successfully Deleted"});
})

module.exports = router;