export function errorHandler(err, req, res, next) {
  console.error('Error:', err.stack || err.message)
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' })
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: Object.values(err.errors).map(e => e.message)
    })
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate entry' })
  }
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  })
}

export function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` })
}
