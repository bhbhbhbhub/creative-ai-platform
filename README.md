# 🎬 AI Creative Platform for Videographers & Fashion Designers

An intelligent web-based platform that assists creative professionals in pre-production planning using AI, computer vision, and natural language processing.

## 📋 Project Overview

This platform analyzes uploaded scripts, images, and themes to generate:
- **Shot Lists** - Professional shot sequences with camera angles and movements
- **Lighting Suggestions** - Intelligent lighting setups based on mood and time
- **Color Palettes** - Extracted color schemes from reference images
- **Styling Recommendations** - Fashion and wardrobe suggestions
- **Mood Boards** - Visual reference compilation

### 🎯 Target Users
- Videographers
- Fashion Photographers
- Fashion Designers
- Creative Directors
- Content Creators

### 🌍 UN SDG Alignment
- **SDG 8**: Decent Work and Economic Growth - Empowering creative professionals
- **SDG 9**: Industry, Innovation, and Infrastructure - AI-driven innovation in creative industry

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **VS Code** (Recommended)
   - Download from: https://code.visualstudio.com/

4. **Git** (Optional, for version control)
   - Download from: https://git-scm.com/

---

## 📦 Installation Steps

### Step 1: Download the Project

If you received this as a folder:
```bash
cd path/to/creative-ai-platform
```

If cloning from Git:
```bash
git clone <repository-url>
cd creative-ai-platform
```

### Step 2: Open in VS Code

```bash
code .
```

Or manually:
1. Open VS Code
2. File → Open Folder
3. Select `creative-ai-platform` folder

### Step 3: Install Backend Dependencies

Open VS Code terminal (Ctrl + ` or View → Terminal):

```bash
cd backend
npm install
```

This will install:
- Express (web server)
- Multer (file uploads)
- Sharp (image processing)
- Natural & Compromise (NLP)
- Node-Vibrant (color extraction)
- And more...

**Installation time:** 2-3 minutes

### Step 4: Start the Backend Server

```bash
npm start
```

You should see:
```
🎬 ================================
🎨 AI Creative Platform Backend
🎬 ================================
🚀 Server: http://localhost:5000
📁 Uploads: /path/to/uploads
📦 Outputs: /path/to/outputs
✨ Features:
   - Script Analysis (NLP)
   - Shot List Generation
   - Color Palette Extraction
   - Lighting Suggestions
   - Styling Recommendations
🎬 ================================
```

**Keep this terminal running!**

### Step 5: Open the Frontend

Open a **NEW** terminal in VS Code (click the + icon):

```bash
cd ../frontend
```

Then open the HTML file in your browser:

**Option A: Using Live Server (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

**Option B: Direct File Open**
1. Navigate to `frontend/index.html`
2. Double-click to open in browser
3. Or drag file into browser window

**Option C: Using Python (if installed)**
```bash
python -m http.server 8000
```
Then visit: http://localhost:8000

---

## 🎨 How to Use the Platform

### 1. Upload Your Materials

**Script/Concept:**
- Paste your video script or concept description
- The AI will analyze:
  - Scenes and structure
  - Mood and tone
  - Time of day
  - Locations and characters

**Reference Images:**
- Drag and drop images
- Or click to browse
- Supported: JPG, PNG, GIF, PDF, TXT

### 2. Configure Project

- **Project Type**: Select video production, fashion, commercial, etc.
- **Theme**: Enter style keywords (e.g., "dramatic", "romantic", "modern")

### 3. Generate

Click "Generate Pre-Production Package"

The AI will:
1. Parse your script using NLP
2. Extract color palettes from images
3. Generate professional shot lists
4. Suggest lighting setups
5. Provide styling recommendations

### 4. Review Results

You'll see:
- **Script Analysis**: Mood, locations, characters detected
- **Shot List**: Complete breakdown with camera angles
- **Lighting Setup**: Equipment and positioning
- **Color Palette**: Extracted color schemes with hex codes
- **Styling Ideas**: Outfit, fabric, and accessory suggestions

### 5. Export

- Download complete package as JSON
- Share with your team
- Use in production planning

---

## 📁 Project Structure

```
creative-ai-platform/
│
├── backend/                    # Server-side code
│   ├── server.js              # Main API server
│   ├── package.json           # Dependencies
│   ├── uploads/               # Uploaded files (auto-created)
│   ├── outputs/               # Generated results (auto-created)
│   │   ├── shot-lists/
│   │   ├── color-palettes/
│   │   └── mood-boards/
│   └── node_modules/          # Installed packages
│
└── frontend/                   # Client-side code
    ├── index.html             # Main webpage
    ├── style.css              # Styling
    ├── app.js                 # JavaScript logic
    └── assets/                # Images, icons (optional)
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Multer** - File upload handling
- **Sharp** - Image processing
- **Jimp** - Advanced image manipulation
- **Natural** - Natural language processing
- **Compromise** - Text analysis
- **Node-Vibrant** - Color extraction

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - Interactivity
- **Fetch API** - Backend communication

### AI/ML Features
- **Natural Language Processing** - Script analysis
- **Computer Vision** - Image processing
- **Color Theory** - Palette generation
- **Rule-Based AI** - Shot and lighting suggestions

---

## 🔧 Development Guide

### Running in Development Mode

With auto-restart on file changes:

```bash
cd backend
npm run dev
```

This uses `nodemon` to automatically restart the server when you modify code.

### Testing the API

Using curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Analyze script
curl -X POST http://localhost:5000/api/analyze-script \
  -H "Content-Type: application/json" \
  -d '{"scriptText": "INT. STUDIO - DAY. A model walks...", "theme": "fashion"}'
```

Using Postman:
1. Download Postman
2. Import the API endpoints
3. Test each route individually

### Modifying Features

**Add new shot types** (`backend/server.js`):
```javascript
const shotTypes = [
    { type: 'Your New Shot', description: 'Description' },
    // ... existing shots
];
```

**Add lighting setups** (`backend/server.js`):
```javascript
const lightingSetups = {
    'morning-dramatic': 'Your Custom Setup',
    // ... existing setups
};
```

**Customize styling** (`frontend/style.css`):
```css
:root {
    --primary-color: #YOUR_COLOR;
    /* Modify theme colors */
}
```

---

## 🐛 Troubleshooting

### Backend won't start

**Issue:** `Error: Cannot find module 'express'`
**Solution:**
```bash
cd backend
npm install
```

### Port already in use

**Issue:** `Error: listen EADDRINUSE: address already in use :::5000`
**Solution:**
```bash
# Change port in backend/server.js
const PORT = process.env.PORT || 5001;  // Change 5000 to 5001
```

Or kill the process using port 5000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

### CORS errors in browser

**Issue:** Browser blocks API requests
**Solution:** Already handled by `cors` middleware in server.js

If still having issues:
```javascript
// In server.js, add:
app.use(cors({
    origin: 'http://localhost:8000',  // Your frontend URL
    credentials: true
}));
```

### File uploads failing

**Issue:** Files not uploading
**Check:**
1. File size < 100MB
2. Correct file types (images, PDF, TXT)
3. `uploads/` folder exists (auto-created)
4. File permissions

### Frontend not connecting to backend

**Issue:** "Backend server not connected"
**Solution:**
1. Ensure backend is running
2. Check console for errors
3. Verify API_URL in `frontend/app.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

---

## 📊 Features Breakdown

### 1. Script Analysis (NLP)

**Technology:** Natural + Compromise libraries

**Extracts:**
- Scenes and structure
- Characters and locations
- Mood/tone (dramatic, romantic, energetic, etc.)
- Time of day (morning, afternoon, evening, night)

**Example Input:**
```
INT. FASHION STUDIO - MORNING

Soft natural light floods through floor-to-ceiling windows. 
A MODEL in flowing silk walks gracefully across the minimalist 
white backdrop. The photographer adjusts her camera, capturing 
the dramatic interplay of light and shadow.
```

**Example Output:**
```json
{
  "mood": "dramatic",
  "timeOfDay": "morning",
  "locations": ["Fashion Studio"],
  "characters": ["Model", "Photographer"],
  "wordCount": 45
}
```

### 2. Shot List Generation

**Generates professional shots:**
- Establishing shots
- Medium shots
- Close-ups
- Over-the-shoulder
- Detail shots

**Each shot includes:**
- Shot number
- Shot type
- Description
- Camera lens recommendation
- Movement (static/handheld/dynamic)
- Lighting setup
- Duration

### 3. Lighting Suggestions

**Based on:**
- Time of day
- Mood/tone
- Scene type

**Setups include:**
- 3-Point Lighting (Standard)
- Rembrandt Lighting (Dramatic)
- Butterfly Lighting (Flattering)
- High-Key Lighting (Bright, even)
- Low-Key Lighting (Dark, moody)

### 4. Color Palette Extraction

**Technology:** Node-Vibrant (Computer Vision)

**Extracts 6 colors:**
- Vibrant
- Muted
- Dark Vibrant
- Dark Muted
- Light Vibrant
- Light Muted

**Output:** Hex codes for design software

### 5. Styling Recommendations

**Suggests:**
- Outfit ideas based on mood
- Fabric types
- Accessories
- Props

**Mood-based styling:**
- Dramatic: Bold, structured, monochrome
- Romantic: Flowing, soft, delicate
- Energetic: Sporty, bright, dynamic

---

## 🚢 Deployment Options

### Option 1: Heroku (Backend)

1. Create Heroku account
2. Install Heroku CLI
3. Deploy:
```bash
cd backend
heroku create your-app-name
git push heroku main
```

### Option 2: Vercel (Frontend)

1. Install Vercel CLI: `npm i -g vercel`
2. Deploy:
```bash
cd frontend
vercel
```

### Option 3: Netlify (Frontend)

1. Drag and drop `frontend` folder to Netlify
2. Or use Netlify CLI

### Option 4: Railway (Full Stack)

1. Sign up at railway.app
2. Connect GitHub repo
3. Auto-deploys on push

### Database Integration (Optional)

For production, add MongoDB:

```bash
npm install mongoose
```

```javascript
// In server.js
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);
```

---

## 📈 Future Enhancements

### Planned Features
- [ ] User authentication
- [ ] Project saving to database
- [ ] PDF export of shot lists
- [ ] Video thumbnail generation
- [ ] AI-powered mood board creation
- [ ] Team collaboration
- [ ] Mobile app
- [ ] Integration with editing software

### Advanced AI Features
- [ ] GPT integration for script improvement
- [ ] Stable Diffusion for mood board generation
- [ ] Voice-to-text for script input
- [ ] Real-time collaboration

---

## 👨‍💻 Development Team

**Project Supervisor:**  
Dr. Pramod Vishwakarma  
Associate Professor  
Department of CSE – Apex  
Chandigarh University  
pramod.e9758@cumail.in

---

## 📄 License

This project is for educational purposes as part of academic requirements at Chandigarh University.

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review console logs
3. Contact project supervisor

---

## 🎓 Academic Information

**Course:** Computer Science Engineering  
**Department:** CSE – Apex  
**Institution:** Chandigarh University  
**Project Type:** Final Year Project / Capstone  
**Focus Areas:** AI, Computer Vision, Web Development, NLP  
**SDG Goals:** SDG 8 (Decent Work) & SDG 9 (Innovation)

---

**Built with ❤️ using AI and Open Source Technologies**
