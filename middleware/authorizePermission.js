
 const authorizePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user || !req.user.permissions) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (!req.user.permissions.includes(permission)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    next();
  };
};

export default authorizePermission