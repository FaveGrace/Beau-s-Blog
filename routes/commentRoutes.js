const express = require('express');
const {addComment, getCommentByBlog, deleteComment} = require('../controllers/commentController');
const protect = require('../middlewares/authMiddleware');
const router = express.Router();

router.post('/add-comment', protect, addComment);
router.get('/get-comments/:id', getCommentByBlog)

module.exports = router;