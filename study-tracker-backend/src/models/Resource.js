import mongoose from 'mongoose'

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, default: '' },
  url: { type: String, required: true, trim: true },
  icon: { type: String, default: 'youtube', enum: ['youtube', 'link', 'github', 'docs'] },
  color: { type: String, default: 'red', enum: ['red', 'amber', 'purple', 'green'] },
  order: { type: Number, default: 0 }
}, { timestamps: true })

export default mongoose.model('Resource', resourceSchema)
