const jwt = require('jsonwebtoken')
const jwtConfig = require('../config/jwt')

module.exports = (req, res, next) => {
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ message: 'Unauthorized' })

  const token = header.split(' ')[1]

  try {
    const decoded = jwt.verify(token, jwtConfig.secret)
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}
