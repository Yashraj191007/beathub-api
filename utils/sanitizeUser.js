const sanitizeUser = (user) => {
  if (!user) {
    return null;
  }

  if (typeof user.toSafeObject === 'function') {
    return user.toSafeObject();
  }

  return {
    id: user._id || user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
};

module.exports = sanitizeUser;
