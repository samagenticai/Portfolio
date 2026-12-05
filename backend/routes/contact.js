import { Router } from 'express'
import { appendFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'
import Message from '../models/Message.js'

const router = Router()
const hits = new Map() // tiny in-memory rate limit: 5 messages / hour / IP
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'messages.jsonl')

router.post('/', async (req, res) => {
  const {
    name = '',
    businessName = '',
    email = '',
    phone = '',
    location = '',
    businessType = '',
    service = '',
    budget = '',
    message = '',
    website = '',
  } = req.body ?? {}

  if (website) return res.json({ ok: true }) // honeypot: bots fill this, humans never see it

  if (!name.trim() || !EMAIL.test(email) || message.trim().length < 5) {
    return res.status(400).json({ ok: false, error: 'Please fill your name, a valid email and project details.' })
  }
  const now = Date.now()
  const recent = (hits.get(req.ip) ?? []).filter((t) => now - t < 3600_000)
  if (recent.length >= 5) return res.status(429).json({ ok: false, error: 'Too many messages. Try again later.' })
  recent.push(now)
  hits.set(req.ip, recent)

  const doc = {
    name: name.trim(),
    businessName: String(businessName).trim().slice(0, 100),
    email: email.trim(),
    phone: String(phone).trim().slice(0, 40),
    location: String(location).trim().slice(0, 80),
    businessType: String(businessType).trim().slice(0, 60),
    service: String(service).trim().slice(0, 80),
    budget: String(budget).trim().slice(0, 40),
    message: message.trim().slice(0, 2000),
    ip: req.ip,
  }
  if (mongoose.connection.readyState === 1) {
    await Message.create(doc)
    return res.status(201).json({ ok: true, stored: 'mongodb' })
  }
  // No database connected: still keep the inquiry in backend/data/messages.jsonl so nothing is lost.
  await mkdir(dirname(FILE), { recursive: true })
  await appendFile(FILE, JSON.stringify({ ...doc, at: new Date().toISOString() }) + '\n')
  res.status(201).json({ ok: true, stored: 'file' })
})

export default router
