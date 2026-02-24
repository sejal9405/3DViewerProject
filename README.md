# 🏗️ Interactive 3D Building Viewer

> **Science Exhibition 2025** — An interactive 3D building exploration tool built with  MERN stack + Three.js

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000?style=flat&logo=three.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎮 **Interactive 3D Viewer** | Rotate, zoom, pan with smooth OrbitControls |
| 🏛️ **3 Demo Buildings** | Modern Apartment, Office Building, Villa House |
| 🖱️ **Click-to-Select** | Click any room to highlight and view details |
| 📋 **Info Panel** | Shows room area, materials, capacity, features |
| 🏗️ **Floor Navigation** | Switch between floors with animated camera |
| 🌙 **Day/Night Mode** | Toggle realistic lighting with smooth transitions |
| 🤖 **AI Recommendations** | Rule-based building recommender (budget/rooms/style) |
| 🔄 **Reset View** | One-click camera reset with animation |
| 📱 **Responsive** | Desktop + mobile with touch gestures |
| ⏳ **Loading Progress** | Animated progress bar during data load |

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **3D Engine**: Three.js + @react-three/fiber + @react-three/drei
- **State**: Zustand
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Node.js + Express.js + TypeScript
- **Database**: MongoDB (optional — works without it)
- **AI**: Rule-based recommendation engine

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (optional)

### 1. Install Dependencies

```bash
# Client
cd client
npm install

# Server
cd ../server
npm install
```

### 2. Configure Environment

```bash
# In /server, copy .env.example to .env
cp server/.env.example server/.env
# Edit MONGODB_URI if you have MongoDB, or leave default
```

### 3. Run Development Servers

```bash
# Terminal 1: Start server
cd server
npm run dev

# Terminal 2: Start client
cd client
npm run dev
```

Visit **http://localhost:5173** to see the app!

> 💡 The app works without MongoDB — it uses in-memory data as fallback.

## 📁 Project Structure

```
project-root/
├── client/                       # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── ThreeCanvas.tsx    # R3F Canvas + camera + lighting
│   │   │   ├── BuildingViewer.tsx # Procedural 3D building
│   │   │   ├── InfoPanel.tsx      # Selected part details
│   │   │   ├── ControlPanel.tsx   # Top bar controls
│   │   │   ├── ThemeToggle.tsx    # Day/Night float button
│   │   │   ├── AIRecommendation.tsx # AI modal
│   │   │   └── LoadingScreen.tsx  # Loading overlay
│   │   ├── stores/viewerStore.ts  # Zustand state
│   │   ├── hooks/useBuildingModel.ts
│   │   ├── types/index.ts
│   │   ├── data/buildings.ts      # Sample building data
│   │   └── App.tsx
│   └── tailwind.config.js
├── server/                       # Express + TypeScript
│   ├── src/
│   │   ├── models/Building.ts    # MongoDB schema
│   │   ├── routes/buildings.ts   # API routes
│   │   ├── ai/recommendation.ts  # AI scoring engine
│   │   ├── seed.ts               # Database seeder
│   │   └── index.ts              # Server entry
│   └── .env
└── README.md
```

## 🎮 How to Use

1. **Rotate**: Left-click drag on 3D view
2. **Zoom**: Scroll wheel
3. **Pan**: Right-click drag
4. **Select Room**: Click any colored room block
5. **Switch Floor**: Use floor dropdown in top bar
6. **Day/Night**: Click 🌙/☀️ floating button
7. **AI Recommend**: Click "🤖 AI Recommend" button
8. **Reset**: Click "🔄 Reset" to return to default view

## 🧠 AI Recommendation Engine

The AI recommender scores buildings based on:
- **Budget Match** (40%): How closely the budget aligns
- **Room Count** (30%): Number of rooms vs. needs
- **Style Preference** (30%): Architectural style match

Input your preferences → Get top 3 recommendations with match percentage!

## 📜 License

MIT © 2025 Science Exhibition Team
