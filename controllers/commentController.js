const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
    try{
        const comment = await Comment.create({
            comment: req.body.comment,
            blog: req.body.blogId
        });
        res.status(201).json({comment});
    }catch(error){
        res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getCommentByBlog = async (req, res) => {
    try{
        const comments = await Comment.find({blog: req.params.blogId});
       res.status(200).json({comments});
   }catch(error){
       res.status(500).json({message: 'Server error.', error: error.message});
   }
};