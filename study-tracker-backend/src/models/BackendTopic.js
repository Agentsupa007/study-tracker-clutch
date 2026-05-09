import mongoose from 'mongoose'

const backendTopicSchema = new mongoose.Schema({
  section: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  done: { type: Boolean, default: false },
  note: { type: String, default: '' },
  order: { type: Number, default: 0 }
}, { timestamps: true })

backendTopicSchema.index({ section: 1, order: 1 })

export default mongoose.model('BackendTopic', backendTopicSchema)
