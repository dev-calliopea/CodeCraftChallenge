const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

function authGuard(req, res, next) {
    const authHeader = req.headers.authorization;
    console.log("Authorization header:", authHeader);
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: "Unauthorized. Please login as a correct user.", redirect: "/auth/login" });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: "Invalid token. Please login.", redirect: "/auth/login" });
    }
}

// Middleware pour vérifier le rôle admin
function requireAdmin(req, res, next) {
    if (!req.user || !req.user.roles || !req.user.roles.includes('admin')) {
        return res.status(403).json({ error: "Admin access required" });
    }
    next();
}


// Middleware pour vérifier si l'utilisateur est admin OU correspond à l'id de la ressource
function requireSelfOrAdmin(req, res, next) {
    // req.user.userId doit être une string, req.params.id aussi
    if (
        req.user &&
        (
            (req.user.roles && req.user.roles.includes('admin')) ||
            req.user.userId === req.params.id
        )
    ) {
        return next();
    }
    return res.status(403).json({ error: "Forbidden. You are not allowed to perform this action." });
}

module.exports = { authGuard, requireAdmin, requireSelfOrAdmin };