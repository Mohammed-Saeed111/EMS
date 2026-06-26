import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const verifyUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader ? authHeader.split(' ')[1] : null;
        if (!token) {
            return res.status(404).json({ success: false, error: "token not provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (!decoded) {
            return res.status(404).json({ success: false, error: "token not valid" });
        }

        const user = await User.findById(decoded._id).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, error: "user not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({ success: false, error: "server side error" });
    }
};

export default verifyUser;