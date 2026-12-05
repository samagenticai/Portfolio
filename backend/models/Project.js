import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    volume: String,
    badge: { type: String, default: 'Live Project' },
    spineTitle: String,
    title: { type: String, required: true },
    industry: String,
    year: String,
    hue: { type: Number, default: 200 },
    goal: String,
    workSummary: String,
    ourWork: [{ area: String, detail: String }],
    deliverables: [String],
    tags: [String],
    servicePreset: String,
    businessPreset: String,
    live: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export default mongoose.model('Project', projectSchema)
