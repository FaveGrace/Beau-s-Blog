const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const User = require('../models/User');

exports.dashboardData = async (req, res) => {
    try{
        const totalUsers = await User.countDocuments();
        const totalBlogs = await Blog.countDocuments();
        const totalComments = await Comment.countDocuments();
        const latestUsers = await User.find().sort({createdAt: -1}).limit(5).select('-password');

        res.status(200).json({
            stats: {
                totalUsers,
                totalBlogs,
                totalComments
            },
            latestUsers
        });
    }catch(error){
        console.error('Error fetching dashboard data:', error);
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.makeAdmin = async (req, res) => {
    try{
        const {userId} = req.params;

        const user = await User.findById(userId);
        if(!user) return res.status(404).json({message: 'User not found.'});

        user.role = 'admin';
        await user.save();

        res.status(200).json({message: `${user.name} is now an admin.`, user: {id: user._id, email: user.email, role: user.role}});
    }catch(error){
        res.status(500).json({message: 'Internal server error', error: error.message});
    }
};