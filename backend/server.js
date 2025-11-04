require('dotenv').config()
const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const multer = require('multer')
const jwt = require('jsonwebtoken')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

// Serve static files from the public directory
app.use('/image/uploads', express.static(path.join(__dirname, '../public/image/uploads')))

const dbPath = path.join(__dirname, 'db.json')

// --- AUTHENTICATION ---
const { ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET } = process.env

app.post('/api/login', (req, res) => {
  const { username, password } = req.body
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' })
    res.json({ token })
  } else {
    res.status(401).send('Invalid credentials')
  }
})

// --- MIDDLEWARE FOR API PROTECTION ---
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (authHeader) {
    const token = authHeader.split(' ')[1] // Bearer <token>
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.sendStatus(403) // Forbidden
      }
      req.user = user
      next()
    })
  } else {
    res.sendStatus(401) // Unauthorized
  }
}

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/image/uploads'))
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  },
})

const upload = multer({ storage: storage })

// Get all portfolio items (publicly accessible)
app.get('/api/portfolio', (req, res) => {
  fs.readFile(dbPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading database')
    }
    res.json(JSON.parse(data).portfolio)
  })
})

// --- PROTECTED ROUTES ---
// Add a new portfolio item
app.post('/api/portfolio', authenticateJWT, upload.single('image'), (req, res) => {
  fs.readFile(dbPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading database')
    }

    let imagePaths = []

    if (req.file) {
      // กรณีที่ 1: มีการอัปโหลดไฟล์ใหม่ (สำคัญที่สุด)
      imagePaths = [`/image/uploads/${req.file.filename}`]
    } else if (req.body.image_url && req.body.image_url.trim() !== '') {
      // กรณีที่ 2: ไม่ได้อัปโหลดใหม่ แต่มีการกรอก URL/Path รูปภาพมาในฟอร์ม
      // (สมมติว่า input field ในฟอร์มชื่อ 'image_url')
      imagePaths = [req.body.image_url]
    }

    const db = JSON.parse(data)
    const newId = db.portfolio.length > 0 ? Math.max(...db.portfolio.map((p) => p.id)) + 1 : 1
    const newItem = {
      id: newId,
      title: req.body.title,
      content: req.body.content,
      image: imagePaths, // <--- ใช้ตัวแปรนี้แทน
      sw: req.body.sw ? req.body.sw.split(',') : [],
      type: 2,
    }

    db.portfolio.push(newItem)

    fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Error writing to database')
      }
      res.status(201).json(newItem)
    })
  })
})

// Update a portfolio item
app.put('/api/portfolio/:id', authenticateJWT, upload.single('image'), (req, res) => {
  const id = parseInt(req.params.id, 10)
  fs.readFile(dbPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading database')
    }

    let db = JSON.parse(data)
    const itemIndex = db.portfolio.findIndex((item) => item.id === id)

    if (itemIndex === -1) {
      return res.status(404).send('Item not found')
    }

    const updatedItem = {
      ...db.portfolio[itemIndex],
      title: req.body.title,
      content: req.body.content,
      // If a new image is uploaded, update the path. Otherwise, keep the old one.
      image: req.file ? [`/image/uploads/${req.file.filename}`] : db.portfolio[itemIndex].image,
    }

    db.portfolio[itemIndex] = updatedItem

    fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Error writing to database')
      }
      res.json(updatedItem)
    })
  })
})

// Delete a portfolio item
app.delete('/api/portfolio/:id', authenticateJWT, (req, res) => {
  const id = parseInt(req.params.id, 10)
  fs.readFile(dbPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading database')
    }

    let db = JSON.parse(data)
    const initialLength = db.portfolio.length
    db.portfolio = db.portfolio.filter((item) => item.id !== id)

    if (db.portfolio.length === initialLength) {
      return res.status(404).send('Item not found')
    }

    fs.writeFile(dbPath, JSON.stringify(db, null, 2), (err) => {
      if (err) {
        return res.status(500).send('Error writing to database')
      }
      res.status(204).send() // No Content
    })
  })
})

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`)
})
