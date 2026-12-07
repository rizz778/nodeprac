export const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const token = authHeader.split(" ")[1];

    if (token !== "abc123") {
        return res.status(401).json({
            message: "Invalid token"
        });
    }

    req.user = {
        id: 1,
        role: "admin"
    };

    next();
}