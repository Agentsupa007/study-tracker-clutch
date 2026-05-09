import mongoose from 'mongoose'

const apiTestSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  desc: { type: String, default: '' },
  done: { type: Boolean, default: false },
  note: { type: String, default: '' },
  order: { type: Number, default: 0 }
}, { timestamps: true })

apiTestSchema.index({ order: 1 })

export default mongoose.model('ApiTest', apiTestSchema)
