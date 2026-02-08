// Middleware to verify JWT

import jwt from 'jsonwebtoken';

export default function verifyToken(req, res, next) {

  // Extract token from "Authorization" header (expected format: "Bearer <token>")
  const token = req.headers.authorization?.split(' ')[1];
 
  // If no token found, reject the request
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    // Verify token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
   // Attach decoded user ID to request object for use in routes/controllers
    req.user = decoded;
  

    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}