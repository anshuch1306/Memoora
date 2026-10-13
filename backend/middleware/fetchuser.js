const JWT_SECRET = process.env.JWT_SECRET;
const jwt = require('jsonwebtoken');

const fetchuser = (req, res, next) => {
    const token = req.header('jwt-token');
    console.log("Token received:", !!token);
console.log("JWT secret loaded:", !!process.env.JWT_SECRET);
    if (!token) {
        return res.send(401).json({ error: "Please authenticate using a valid token" });
    }
    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data.user;
        next();
    } catch (error) {
        console.log("JWT error:", error.message);

    return res.status(401).json({
        error: "Please authenticate using a valid token"
         });
    }
}


module.exports = fetchuser;