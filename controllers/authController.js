const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateToken = require('../Utils/generateToken');

exports.registerUser = async (req, res) => {
    try{
        const {name, email, password} = req.body;

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'User already exists.'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({name, email, password: hashedPassword});
        const token = generateToken(user);

        res.status(201).json({ user: {id: user._id, name: user.name, email: user.email}, token });
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({message: 'Invalid login details.'});
        }

        const token = generateToken(user);
        res.status(200).json({token, user: {id: user._id, name: user.name, email: user.email}});
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.getAllUsers = async (req, res) => {
    try{
        const users = await User.find().select('-password');
        res.status(200).json(users);
    }catch(error){
        res.status(500).json({message: 'Server error, please try again later.'});
    }
};

exports.getProfile = async (req, res) => {
    res.status(200).json(req.user);
};