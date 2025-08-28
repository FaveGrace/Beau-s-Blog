const Blog = require('../models/Blog');

exports.createBlog = async (req, res) => {  
    try{
        const blog = await Blog.create({
            title: req.body.title,
            content: req.body.content,
            author: req.body.author
        });
        res.status(201).json({blog});
    }catch(error){
        res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getAllBlogs = async (req, res) => {
    try{
        const blogs = await Blog.find().populate('author', 'name');
        res.status(200).json({blogs});
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.getOneBlog = async (req, res) => {
    try{
        const blog = await Blog.findById(req.params.id).populate('author', 'name');
        if(!blog){
            return res.status(404).json({message: 'Blog not found.'});
        }
        res.status(200).json({blog});
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.updateBlog = async (req, res) => {
    try{
        const blog = await Blog.findById(req.params.id);
        if(!blog){
            return res.status(404).json({message: 'Blog not found.'});
        }
        if(blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin'){
            return res.status(403).json({message: 'You are not authorized to update this blog.'});
        }
        
        blog.title = req.body.title || blog.title;
        blog.content = req.body.content || blog.content;
        await blog.save();
        res.status(200).json({blog});
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.deleteBlog = async (req, res) => {
    try{
        const blog = await Blog.findById(req.params.id);
        if(!blog) return res.status(404).json({message: 'Blog not found.'});
        if(blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin'){
            return res.status(403).json({message: 'You are not authorized to delete this blog.'});
        }

        await blog.deleteOne();
        res.status(200).json({message: 'Blog deleted successfully.'});
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};