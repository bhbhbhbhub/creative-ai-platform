# 🚀 QUICK START GUIDE - VS Code Setup

## For Complete Beginners

Follow these exact steps to get your website running:

---

## ✅ STEP 1: Install Node.js

1. Go to https://nodejs.org/
2. Download the "LTS" version (recommended)
3. Run the installer
4. Click "Next" through all steps
5. **Restart your computer** after installation

**Verify Installation:**
- Open Command Prompt (Windows) or Terminal (Mac)
- Type: `node --version`
- You should see something like: `v18.17.0`

---

## ✅ STEP 2: Install VS Code

1. Go to https://code.visualstudio.com/
2. Download for your operating system
3. Install with default settings
4. Open VS Code

---

## ✅ STEP 3: Open the Project in VS Code

**Method 1 - Drag and Drop:**
1. Locate the `creative-ai-platform` folder
2. Drag it onto VS Code icon

**Method 2 - Open from VS Code:**
1. Open VS Code
2. File → Open Folder
3. Navigate to `creative-ai-platform`
4. Click "Select Folder"

---

## ✅ STEP 4: Open the Terminal

In VS Code:
- Press `Ctrl + `` (backtick key, usually near ESC)
- Or: View → Terminal
- Or: Terminal → New Terminal

You should see a terminal panel at the bottom of VS Code

---

## ✅ STEP 5: Navigate to Backend Folder

In the terminal, type:

```bash
cd backend
```

Press Enter

---

## ✅ STEP 6: Install Dependencies

In the terminal, type:

```bash
npm install
```

Press Enter

**This will take 2-3 minutes.** You'll see lots of text scrolling.  
**Wait until it finishes** and you see the command prompt again.

---

## ✅ STEP 7: Start the Backend Server

In the terminal, type:

```bash
npm start
```

Press Enter

**You should see:**
```
🎬 ================================
🎨 AI Creative Platform Backend
🎬 ================================
🚀 Server: http://localhost:5000
...
```

**✨ SUCCESS! The backend is running!**

**⚠️ IMPORTANT: Keep this terminal running!** Don't close it.

---

## ✅ STEP 8: Open the Frontend

**Option A: Using Live Server Extension (RECOMMENDED)**

1. In VS Code left sidebar, click Extensions (or press Ctrl+Shift+X)
2. Search for "Live Server"
3. Click Install on "Live Server by Ritwick Dey"
4. After installation, navigate to `frontend/index.html` in VS Code
5. Right-click on `index.html`
6. Select "Open with Live Server"
7. Your browser will automatically open the website!

**Option B: Manual File Open**

1. In VS Code, navigate to `frontend/index.html`
2. Right-click on the file
3. Select "Reveal in File Explorer" (Windows) or "Reveal in Finder" (Mac)
4. Double-click `index.html` to open in your default browser

**Option C: Using Python (if you have it installed)**

Open a NEW terminal (click the + icon in terminal panel):
```bash
cd frontend
python -m http.server 8000
```
Then visit: http://localhost:8000 in your browser

---

## ✅ STEP 9: Test the Website

1. You should see the AI Creative Platform website
2. Scroll down to the "Create Your Project" section
3. Try these tests:

**Test 1 - Simple Script Analysis:**
- Paste this into the Script box:
```
INT. FASHION STUDIO - MORNING
A model walks gracefully through a minimalist studio. 
Soft natural light creates dramatic shadows.
```
- Click "Generate Pre-Production Package"
- Wait 3-5 seconds
- See the AI-generated results!

**Test 2 - With Image Upload:**
- Select Project Type: "Fashion Photography"
- Theme: "Romantic"
- Upload any image from your computer
- Add a script (optional)
- Click Generate
- View the extracted color palette!

---

## 🎉 YOU'RE DONE!

Your AI Creative Platform is now running!

### What You Can Do Now:

1. **Upload Scripts** - Paste video scripts or concepts
2. **Upload Images** - Drag and drop reference photos
3. **Get AI Analysis** - Receive professional shot lists
4. **Extract Colors** - Get color palettes from images
5. **Download Results** - Export as JSON for your team

---

## 🔄 How to Start It Again Later

**Every time you want to use the platform:**

1. Open VS Code
2. Open the `creative-ai-platform` folder
3. Open terminal (Ctrl + `)
4. Navigate to backend: `cd backend`
5. Start server: `npm start`
6. Open `frontend/index.html` in browser

---

## ⚠️ Common Issues & Solutions

### Issue: "npm is not recognized"
**Solution:** Node.js not installed properly.  
- Reinstall Node.js
- Restart computer
- Try again

### Issue: "Cannot find module"
**Solution:** Dependencies not installed.
```bash
cd backend
npm install
```

### Issue: Port 5000 in use
**Solution:** Change the port.
- Open `backend/server.js`
- Change line: `const PORT = process.env.PORT || 5000;`
- To: `const PORT = process.env.PORT || 5001;`
- Save file
- Restart server

### Issue: Website shows "Backend not connected"
**Solution:** Backend server not running.
- Check if terminal shows the backend running
- Look for the 🎬 ASCII art
- If not, run `npm start` in backend folder

### Issue: Files not uploading
**Solution:** 
- Check file size (must be < 100MB)
- Check file type (images, PDF, TXT only)
- Check browser console for errors (F12 → Console tab)

---

## 📚 Next Steps

1. Read the full README.md for advanced features
2. Customize colors in `frontend/style.css`
3. Add new features in `backend/server.js`
4. Deploy to the internet (see Deployment section in README)

---

## 💡 Pro Tips

**Tip 1:** Use Ctrl+S to save files frequently

**Tip 2:** Open VS Code terminal with Ctrl+` (backtick)

**Tip 3:** Use Ctrl+F to search within files

**Tip 4:** Install "Prettier" extension for auto-formatting code

**Tip 5:** Use Ctrl+B to toggle the sidebar

**Tip 6:** Split editor with Ctrl+\\ to view multiple files

---

## 🆘 Need Help?

1. Check the Troubleshooting section above
2. Read error messages in the terminal carefully
3. Google the error message
4. Check browser console (F12 → Console)
5. Ask your project supervisor

---

## 📝 Keyboard Shortcuts Reference

| Action | Windows/Linux | Mac |
|--------|---------------|-----|
| Open Terminal | Ctrl + ` | Cmd + ` |
| Save File | Ctrl + S | Cmd + S |
| Find in File | Ctrl + F | Cmd + F |
| Open File | Ctrl + P | Cmd + P |
| Toggle Sidebar | Ctrl + B | Cmd + B |
| Open Command Palette | Ctrl + Shift + P | Cmd + Shift + P |

---

**Happy Coding! 🎬✨**
