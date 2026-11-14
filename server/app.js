import dotenv  from "dotenv"
import express from "express"
import http from "http"
import path from "path"
import cors from "cors"
import helmet from "helmet"
import socketIO from "socket.io"
import { MongoClient } from "mongodb"

import createUserSchema from "./schema/userSchema.js"
import createSessionSchema from "./schema/sessionSchema.js"
import createAppointmentSchema from "./schema/appointmentSchema.js"
import createChatSchema from "./schema/chatSchema.js"
import createMessageSchema from "./schema/messageSchema.js"

import UserDAO from "./dao/userDAO"
import SessionDAO from "./dao/sessionDAO"
import AppointmentDAO from "./dao/appointmentDAO"
import ChatDAO from "./dao/chatDAO"
import MessageDAO from "./dao/messageDAO"
import DegreeDAO from "./dao/degreeDAO"
import JobDAO from "./dao/jobDAO"
import ServiceDAO from "./dao/serviceDAO"
import InsuranceDAO from "./dao/insuranceDAO"
import PaymentDAO from "./dao/paymentDAO"
import LabReportDAO from "./dao/labReportDAO"
import MedicationDAO from "./dao/medicationDAO"
import NoteDAO from "./dao/noteDAO"

import { notFound, errorHandler } from "./middlewares"
import AppRouter from "./api/appRouter"
import ChatInterface from "./api/chatApp/chatInterface"

dotenv.config()

// Setting up express & must use middleware
let app = express()
app.use(cors())
app.use(express.json())
app.set('trust proxy', 1) // When using something like nginx or apache as a proxy
app.use(helmet({
  contentSecurityPolicy: false,
  frameguard: false,
  hsts: false,
})) // Allow React scripts, fonts, inline styles, iframe previews, and standard HTTP

const buildPath = path.resolve(__dirname, '../build')

// Request logging and header adjustment for webview / iframe preview support
app.use((req, res, next) => {
  res.removeHeader('X-Frame-Options')
  res.removeHeader('Strict-Transport-Security')
  const start = Date.now()
  res.on('finish', () => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl || req.url} -> ${res.statusCode} (${Date.now() - start}ms)`)
  })
  next()
})

// Serve static assets from build
app.use(express.static(buildPath))
app.use('/static', express.static(path.join(buildPath, 'static')))
app.use('/public', express.static(buildPath))
app.use('/api', AppRouter)

// Basic Routing
app.get('/robots.txt', (req, res) => res.sendFile(path.join(buildPath, 'robots.txt')))
app.get('*', (req, res) => res.sendFile(path.join(buildPath, 'index.html')))

// Custom Middleware
app.use(notFound)
app.use(errorHandler)


// Establish a new connection to DB.
MongoClient.connect(process.env.DB_URI,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    poolSize: 100,
    writeConcern: {
      wtimeout: 2500
    }
  },
).catch(err => {
  console.error(err.stack)
  process.exit(1)
}).then(async client => {
  try {
    await createUserSchema(client)
    await createSessionSchema(client)
    await createAppointmentSchema(client)
    await createChatSchema(client)
    await createMessageSchema(client)
  } catch (err) {
    console.error(`Failed to add collections to DB. ${err}`)
  }

  try {
    await UserDAO.injectDB(client)
    await SessionDAO.injectDB(client)
    await AppointmentDAO.injectDB(client)
    await ChatDAO.injectDB(client)
    await MessageDAO.injectDB(client)
    await DegreeDAO.injectDB(client)
    await JobDAO.injectDB(client)
    await ServiceDAO.injectDB(client)
    await InsuranceDAO.injectDB(client)
    await PaymentDAO.injectDB(client)
    await LabReportDAO.injectDB(client)
    await MedicationDAO.injectDB(client)
    await NoteDAO.injectDB(client)

  } catch (err) {
    console.error(`Failed to initialize DAO layer. ${err}`)
  }

  // Setting up node js server
  let port = parseInt(process.env.PORT, 10) || 8000
  let httpServer = http.createServer(app)

  const io = socketIO(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  })
  io.on('connection', (socket) => {
    ChatInterface.register(io, socket)
  })

  let server = httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port} (http://localhost:${port} and http://127.0.0.1:${port})...`)
  });

  // Also enable port 3000 as an alternative if port is 8000, ensuring both URLs work seamlessly
  if (port !== 3000) {
    try {
      const altServer = http.createServer(app);
      altServer.listen(3000, '0.0.0.0', () => {
        console.log(`Port 3000 also active: http://localhost:3000`);
      });
      altServer.on('error', () => {
        // Port 3000 already in use, skip silently
      });
    } catch (e) {
      // Ignore if port 3000 cannot be bound
    }
  }
})
