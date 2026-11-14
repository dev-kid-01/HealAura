# HealAura — Digital Healthcare Platform

> **"Your Health. Our Priority."**

HealAura is a modern, premium digital telemedicine and healthcare management platform connecting patients with board-certified physicians for real-time virtual consultations, appointment scheduling, encrypted clinical messaging, and electronic medical records.

---

## 🌟 Key Features

1. **Split-Screen Authentication & Role-Based Portals:**
   - Dedicated authentication workflows for **Patients** and **Physicians**.
   - Real-time password strength indicator, visibility toggle, format verification, and encrypted JWT session management.

2. **Modern Healthcare Dashboard:**
   - Real-time clinical stats and appointments overview.
   - Live waiting room queue status.
   - Instant consultation booking and physician directory lookup.
   - Medical prescriptions, diagnostic records, and payment history.

3. **Encrypted Tele-Consultations & Messaging:**
   - Real-time Socket.IO chat for direct patient-physician communications.
   - Clinical documents, laboratory reports, and prescription tracking.

4. **Physician Practice Management:**
   - Clinical timetable scheduling and consultation approvals.
   - Customizable clinical services and specialization profiles.

---

## 🛠️ Technology Stack

- **Frontend:** React, Redux Toolkit, React Router, SCSS, Bootstrap CSS
- **Backend:** Node.js, Express.js, Socket.IO
- **Database:** MongoDB
- **Security:** Helmet, CORS, JWT Session Authentication, Bcrypt Password Hashing

---

## 🚀 Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment (`.env`):
   ```env
   PORT=8000
   DB_URI=mongodb://127.0.0.1:27017
   DB_NS=healaura
   DB_SECRET_KEY=healaura_super_secret_jwt_key_2026
   REACT_APP=true
   NODE_ENV=production
   ```

3. Build client & server:
   ```bash
   npm run buildClient
   npm run buildServer
   ```

4. Launch platform:
   ```bash
   npm start
   ```

5. Access HealAura at: **http://localhost:8000**

---

## 📄 License & Attribution

Copyright © 2026 HealAura. All rights reserved.
