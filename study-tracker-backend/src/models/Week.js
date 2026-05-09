import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  done: { type: Boolean, default: false },
  note: { type: String, default: '' }
}, { timestamps: true })

const groupSchema = new mongoose.Schema({
  label: { type: String, required: true, trim: true },
  tasks: [taskSchema]
})

const weekSchema = new mongoose.Schema({
  num: { type: Number, required: true },
  label: { type: String, required: true, trim: true },
  dates: { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
  groups: [groupSchema],
  order: { type: Number, default: 0 }
}, { timestamps: true })

weekSchema.index({ num: 1 })
weekSchema.index({ order: 1 })

export default mongoose.model('Week', weekSchema)
