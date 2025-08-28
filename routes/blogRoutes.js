const express = require('express');
const {createBlog, getAllBlogs, getOneBlog, updateBlog, deleteBlog} = require('../controllers/blogController');
const protect = require('../middlewares/authMiddleware');
const router = express.Router();

router.get('/get-all-blogs', getAllBlogs) //Anyone can see all blogs.
router.post('/create-blog', protect, createBlog); //Only logged in users can create a blog.
router.get('/get-one-blog/:id', getOneBlog) //Anyone can see a single blog.
router.put('/update-blog/:id', protect, updateBlog) //Only author can update their blog.
router.delete('/delete-blog/:id', protect, deleteBlog); //Only author can delete their blog.

    module.exports = router;