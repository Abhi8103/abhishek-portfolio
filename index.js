require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const path    = require('path')

const app  = express()
const PORT = process.env.PORT || 5000

// ─── Middleware ───────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || '*',
}))
app.use(express.json())

// ─── Serve React build in production ─────────────────────────
app.use(express.static(path.join(__dirname, '../client/dist')))

// ─── API Routes ───────────────────────────────────────────────

/**
 * POST /api/contact
 * Receives contact-form submissions and logs them.
 */
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  console.log('\n📬 New contact form submission')
  console.log('───────────────────────────────')
  console.log(`Name   : ${name}`)
  console.log(`Email  : ${email}`)
  console.log(`Message: ${message}`)
  console.log('───────────────────────────────\n')

  res.json({ success: true, message: 'Message received. Thank you!' })
})

/**
 * GET /api/portfolio
 * Returns portfolio metadata.
 */
app.get('/api/portfolio', (req, res) => {
  res.json({
    name:       'Abhishek Sanjay Naik',
    title:      'Graphic Designer Manager | Social Media Account Management',
    email:      'anaik812322@gmail.com',
    phone:      ['8310590856', '6362678143'],
    location:   'Sai Nagar, Kudachi Road, Ugar Khurd, Taluka Kagal, District Belagavi, Karnataka, India',
    dob:        '10 October 2006',
    experience: 'Nov 2024 – Present at Mind IT Services',
    awards:     ['Best Employee Award × 2 (Mind IT Services)', 'Best Marketing Team (Hotel Vazir)'],
    education: [
      'Diploma in Graphic Design — Design School Training Institute, Sangli (Jul–Oct 2024)',
      'COPA — Computer Operator and Programming Assistant (Currently Pursuing)',
      'PUC First Year, Commerce — KSEEB (Feb/Mar 2023)',
      '10th Standard — KSEEB (April 2022)',
    ],
    languages: ['Marathi (Mother tongue)', 'Hindi', 'Kannada', 'English (Intermediate)'],
    tools: {
      design: ['Canva (preferred)', 'Adobe Photoshop', 'CorelDRAW', 'Adobe Illustrator', 'Adobe Express'],
      ai:     ['ChatGPT', 'Google Gemini', 'Google Flow', 'Adobe Firefly'],
      video:  ['CapCut', 'Canva', 'VN Editor'],
    },
  })
})

// ─── SPA fallback ─────────────────────────────────────────────
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'))
})

// ─── Start server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`)
  console.log(`   Mode: ${process.env.NODE_ENV || 'production'}\n`)
})
