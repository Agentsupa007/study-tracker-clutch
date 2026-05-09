import mongoose from 'mongoose'

const statsSchema = new mongoose.Schema({
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: String, default: '' },
  pomosToday: { type: Number, default: 0 },
  pomosDate: { type: String, default: '' },
  totalPomos: { type: Number, default: 0 },
  totalTasksCompleted: { type: Number, default: 0 }
}, { timestamps: true })

statsSchema.statics.getOrCreate = async function () {
  let stats = await this.findOne()
  if (!stats) stats = await this.create({})
  return stats
}

export default mongoose.model('Stats', statsSchema)
