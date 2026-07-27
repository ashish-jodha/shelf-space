const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: true
    },
    author: {
        type: String, 
        trim: true,
        required: true
    },
    status: {
        type: String,
        enum: ["Want to Read" , "Reading" , "Finished"],
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    }
})

module.exports = mongoose.model('Book' , bookSchema);