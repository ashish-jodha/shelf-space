const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

const bookRoutes = require('./routes/book');

app.use(express.json());
app.use(cors({origin: "http://localhost:5173" , credentials: true}));

mongoose.connect('mongodb://127.0.0.1:27017/shelfspace')
    .then(() => console.log('Connected to MongoDB!'))
    .catch((err) => console.error('MongoDB connection error:', err));

app.get('/' , (req , res) => {
    res.redirect('/api/books');
})

app.use('/api/books' , bookRoutes);

const PORT = 3000;
app.listen(PORT , () => {
    console.log(`App is listening to PORT: ${PORT}`);
})