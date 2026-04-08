# 🌱 FarmAI — AI Powered Farming Assistant

FarmAI is an AI-powered farming assistant designed for farmers in **Kerala and Southern Karnataka**, providing **regional language support**, **crop advisory**, **weather forecasting**, and a **farmland leasing platform**.

This project helps farmers make **data-driven decisions** to improve crop yield and reduce losses.

---

# 🚀 Features

## 🌾 AI Farming Assistant
- AI Chat support for farming queries  
- Regional language assistance  
- Smart crop suggestions  

## 🌦 Weather Advisory
- Real-time weather forecasting  
- District-based weather detection  
- Crop-specific farming recommendations  

## 🦠 Crop Disease Detection
- Upload crop images  
- AI-powered disease detection  
- Treatment suggestions  

## 🏞 Land Leasing Platform (USP)
- Farmers can upload land for leasing  
- Image upload support  
- Land details with price & acreage  
- View and explore listings  

## 👤 Farmer Profile
- Name & Location  
- District & Pincode  
- Crops grown  
- Personalized crop advisory  

---

# 🛠 Tech Stack

## Frontend
- React  
- TypeScript  
- Vite  
- Tailwind CSS  
- ShadCN UI  
- Framer Motion  

## Backend
- Node.js  
- Express.js  
- MongoDB  
- Mongoose  

## APIs
- OpenWeatherMap API (Weather Forecast)  
- AI Model API (Crop Disease Detection & Chatbot)  

---

# 📂 Project Structure
FarmAI
│
├── frontend
│   ├── pages
│   ├── components
│   ├── lib
│   └── assets
│
├── backend
│   ├── routes
│   ├── models
│   └── server.js
│
└── README.md
---

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone <your-repo-url>
cd soil-soothe-ai
Or download ZIP → Extract → Open in VS Code

---

# Step 2 — Install Dependencies

Install frontend dependencies from root folder:

```bash
npm install
```

---

# Step 3 — Setup Backend

Navigate to backend folder:

```bash
cd backend
npm install
```

---

# Step 4 — Setup Environment Variables

Create `.env` file inside **backend** folder:

```
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/farmai
OPENWEATHER_API_KEY=your_openweather_api_key
```

---

# Step 5 — Start MongoDB

Open MongoDB Compass

Connect using:

```
mongodb://127.0.0.1:27017
```

Create Database:

```
farmai
```

Collections will be created automatically:

- listings  
- profile  
- chat  
- disease_scans  

---

# Step 6 — Run Backend Server

Inside backend folder:

```bash
node server.js
```

You should see:

```
Connected to MongoDB
Server running on port 5001
```

Backend URL:

```
http://localhost:5001
```

---

# Step 7 — Run Frontend

Open new terminal

Go to project root folder:

```bash
npm run dev
```

Frontend URL:

```
http://localhost:8080
```

---

# Step 8 — Verify Application

Open browser:

```
http://localhost:8080
```

Check:

- Create profile  
- Weather advisory  
- AI chat  
- Disease detection  
- Land listing  
- Image upload  
- MongoDB storage  

---

# Step 9 — Convert to Mobile App (Optional)

Install Capacitor:

```bash
npm install @capacitor/core @capacitor/cli
```

Initialize:

```bash
npx cap init
```

Add Android:

```bash
npx cap add android
```

Build App:

```bash
npm run build
npx cap sync
npx cap open android
```

Run on Android Studio emulator or device

---

# Default Ports

Frontend  
```
http://localhost:8080
```

Backend  
```
http://localhost:5001
```

MongoDB  
```
mongodb://127.0.0.1:27017
```

---

# Tech Stack

Frontend
- React
- TypeScript
- Tailwind CSS
- ShadCN UI

Backend
- Node.js
- Express
- MongoDB

APIs
- OpenWeatherMap API
- AI Model APIs

---

# Features

- AI Farming Assistant  
- Weather Advisory  
- Crop Disease Detection  
- Farmer Profile  
- Land Leasing Platform  
- Image Upload  
- MongoDB Integration  
- Mobile App Ready  

---

# FarmAI

AI Powered Farming Assistant for Kerala & Karnataka Farmers 🌾