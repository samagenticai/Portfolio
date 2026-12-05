import { Router } from 'express'
import mongoose from 'mongoose'
import Project from '../models/Project.js'

const router = Router()

router.get('/', async (_req, res) => {
  if (mongoose.connection.readyState !== 1) return res.json([])
  res.json(await Project.find().sort({ order: 1 }).lean())
})

export default router
