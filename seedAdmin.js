const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGODB_URL)
.then(async () => {
    console.log('MongoDB is connected');

    const adminExists = await User.findOne({email: 'admin@beausblog.com'});
    if(adminExists){
        console.log('Admin already exists:', adminExists.email);
    }else{
        const admin = await User.create({
            name: 'Super Admin',
            email: 'admin@beausblog.com',
            password: 'AdminPass123@',
            role: 'admin'
        });
        console.log('Admin created:', admin.email);
    }

    mongoose.disconnect();
})
.catch(error => {
    console.error('Error seeding admin:', error.message);
    mongoose.disconnect();
});