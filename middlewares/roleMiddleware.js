const admin = (req, res, next) => {
    if(!req.user || !req.user.role || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden: Admin only'});
    }
    next();
}

module.exports = admin;
