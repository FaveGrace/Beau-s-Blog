const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const morgan = require('morgan');

dotenv.config();

const router = require('./routes/index');

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log('MongoDB connected successfully.');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});

app.use('/api', router);

/*
Blog Platform (handles the backend flow for blog application)
Description: Develop a blogging platform where users can write, edit,
and delete blog posts. Other users can read and comment on blog
posts. Implement user roles, such as admins and regular users.
Features:
 User registration and login
 CRUD operations for blog posts
 Comment system for blog posts
 User roles and permissions 
*/