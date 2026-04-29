# 📡 API Documentation — AI Creative Platform

## 🔗 Base URL

http://localhost:5000/api

---

## 🧪 1. Health Check

**GET** `/api/health`
Check if backend is running.

### ✅ Response

```json
{
  "status": "AI Creative Platform Running",
  "timestamp": "2026-01-01T12:00:00.000Z"
}
```

---

## 📤 2. Upload Files

**POST** `/api/upload`
Upload images or documents for analysis.

### 📥 Request

* Content-Type: `multipart/form-data`
* Field: `files` (multiple supported)

### 📤 Response

```json
{
  "message": "Files uploaded successfully",
  "files": [
    {
      "filename": "uuid-image.jpg",
      "originalName": "image.jpg",
      "path": "/uploads/uuid-image.jpg",
      "type": "image/jpeg",
      "size": 245678
    }
  ]
}
```

---

## 🧠 3. Analyze Script

**POST** `/api/analyze-script`
Analyze script using NLP.

### 📥 Request

```json
{
  "scriptText": "INT. STUDIO - MORNING...",
  "theme": "dramatic",
  "projectType": "video"
}
```

### 📤 Response

```json
{
  "analysis": {
    "scenes": ["Scene 1", "Scene 2"],
    "locations": ["Studio"],
    "characters": ["Actor"],
    "timeOfDay": "morning",
    "mood": "dramatic",
    "wordCount": 120
  },
  "shotList": [],
  "lightingRecommendations": {}
}
```

---

## 🎨 4. Analyze Image

**POST** `/api/analyze-image`
Extract color palette from an image.

### 📥 Request

```json
{
  "filename": "uploaded-image.jpg"
}
```

### 📤 Response

```json
{
  "colorPalette": {
    "vibrant": "#FF6B6B",
    "muted": "#95E1D3",
    "darkVibrant": "#2C3E50"
  }
}
```

---

## 🎬 5. Generate Pre-Production Package

**POST** `/api/generate-package`
Generate a full creative plan.

### 📥 Request

```json
{
  "scriptText": "Your script here...",
  "theme": "romantic",
  "images": ["image1.jpg"],
  "projectType": "Fashion Photography"
}
```

### 📤 Response

```json
{
  "message": "Package generated successfully",
  "package": {
    "projectId": "uuid",
    "theme": "romantic",
    "scriptAnalysis": {},
    "shotList": [],
    "lightingSuggestions": {},
    "colorPalettes": [],
    "stylingRecommendations": {}
  }
}
```

---

## 🖼️ 6. Generate AI Image

**POST** `/api/generate-image`
Generate AI image from prompt.

### 📥 Request

```json
{
  "prompt": "cinematic romantic couple on beach sunset"
}
```

### 📤 Response

```json
{
  "success": true,
  "image": "https://image.pollinations.ai/prompt/your-prompt"
}
```

---

## 📂 7. Get All Projects

**GET** `/api/projects`
Retrieve all generated projects.

### 📤 Response

```json
{
  "projects": [
    {
      "id": "uuid",
      "theme": "romantic",
      "projectType": "Photography",
      "createdAt": "2026-01-01",
      "downloadUrl": "/outputs/project.json"
    }
  ]
}
```

---

## ❌ Error Format

```json
{
  "error": "Something went wrong"
}
```

---

## ⚙️ File Upload Limits

* Max file size: **100MB**
* Max files: **10**
* Supported:

  * Images: JPG, PNG, GIF
  * Docs: PDF, TXT, DOCX

---

## 🔐 Authentication

Currently:
No authentication required

(For production: JWT, API keys recommended)

---

## 🌐 CORS

Enabled for development.

Production example:

```js
app.use(cors({
  origin: "https://yourdomain.com"
}));
```

---

## 🧪 Example Flow

```javascript
// Upload
await fetch('/api/upload', { method: 'POST' });

// Generate package
await fetch('/api/generate-package', { method: 'POST' });

// Generate image
await fetch('/api/generate-image', { method: 'POST' });
```

---

## 🚀 Future Improvements

* Real-time progress (WebSockets)
* Authentication system
* Cloud storage
* Multi-image generation

---

## 📌 Notes

* Backend runs on port 5000
* Frontend runs via Live Server
* Configure `.env` before running

---

✨ Built with AI + Web Technologies
