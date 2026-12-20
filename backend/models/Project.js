import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    volume: String,
    badge: { type: String, default: 'Live Project' },
    category: {
      type: String,
      enum: ['Websites', 'Graphic Design', 'SEO & Social', 'Branding'],
      default: 'Websites',
    },
    clientName: String,
    country: String,
    coverImage: String,
    gallery: [String],
    result: String,
    testimonial: String,
    featured: { type: Boolean, default: false },
    isClientWork: { type: Boolean, default: true },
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
