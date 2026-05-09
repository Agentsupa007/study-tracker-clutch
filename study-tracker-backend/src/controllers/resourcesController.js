import Resource from '../models/Resource.js'

export const getAllResources = async (req, res, next) => {
  try {
    const resources = await Resource.find().sort({ order: 1, createdAt: 1 }).lean()
    res.json(resources.map(r => ({
      id: r._id.toString(),
      title: r.title,
      subtitle: r.subtitle,
      url: r.url,
      icon: r.icon,
      color: r.color
    })))
  } catch (err) { next(err) }
}

export const createResource = async (req, res, next) => {
  try {
    const { title, subtitle, url, icon, color } = req.body
    if (!title || !url) return res.status(400).json({ error: 'title and url are required' })
    const count = await Resource.countDocuments()
    const resource = await Resource.create({
      title, subtitle: subtitle || '', url,
      icon: icon || 'youtube',
      color: color || 'red',
      order: count
    })
    res.status(201).json({
      id: resource._id.toString(),
      title: resource.title,
      subtitle: resource.subtitle,
      url: resource.url,
      icon: resource.icon,
      color: resource.color
    })
  } catch (err) { next(err) }
}

export const deleteResource = async (req, res, next) => {
  try {
    const { id } = req.params
    const resource = await Resource.findByIdAndDelete(id)
    if (!resource) return res.status(404).json({ error: 'Resource not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}
