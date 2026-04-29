require('dotenv').config(); // ✅ MUST be first

// Debug (optional)
console.log("GEMINI:", process.env.GEMINI_API_KEY ? "YES" : "NO");
console.log("HF:", process.env.HUGGINGFACE_API_KEY ? "YES" : "NO");

// Hugging Face
const { HfInference } = require('@huggingface/inference');
const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

// Core modules
const express = require('express');
const multer = require('multer');
const https = require('https');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
// Other libraries
const { v4: uuidv4 } = require('uuid');
const natural = require('natural');
const compromise = require('compromise');
const sharp = require('sharp');
const Vibrant = require('node-vibrant');

// Create app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static('uploads'));
app.use('/outputs', express.static('outputs'));

// Create directories
const dirs = ['uploads', 'outputs', 'outputs/mood-boards', 'outputs/shot-lists', 'outputs/color-palettes'];
dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Configure multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${uuidv4()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|pdf|txt|doc|docx/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        if (extname) {
            cb(null, true);
        } else {
            cb(new Error('Only images, PDFs, and text files allowed!'));
        }
    }
});

// ============= AI PROCESSING FUNCTIONS =============

// NLP Script Analysis
function analyzeScript(scriptText) {
    const doc = compromise(scriptText);
    
    // Extract scenes
    const sentences = scriptText.split(/\n\n|\.\s+/);
    const scenes = sentences.filter(s => s.length > 20).slice(0, 10);
    
    // Extract locations
    const locations = doc.places().out('array');
    
    // Extract characters/people
    const characters = doc.people().out('array');
    
    // Extract time of day
    const timeKeywords = {
        'morning': ['morning', 'dawn', 'sunrise', 'breakfast'],
        'afternoon': ['afternoon', 'noon', 'lunch', 'midday'],
        'evening': ['evening', 'sunset', 'dusk', 'dinner'],
        'night': ['night', 'midnight', 'dark']
    };
    
    let timeOfDay = 'day';
    for (const [time, keywords] of Object.entries(timeKeywords)) {
        if (keywords.some(kw => scriptText.toLowerCase().includes(kw))) {
            timeOfDay = time;
            break;
        }
    }
    
    // Detect mood/tone
    const moodKeywords = {
        'dramatic': ['intense', 'dramatic', 'serious', 'tension', 'conflict'],
        'romantic': ['love', 'romantic', 'intimate', 'gentle', 'soft'],
        'energetic': ['fast', 'quick', 'energetic', 'action', 'dynamic'],
        'peaceful': ['calm', 'peaceful', 'serene', 'quiet', 'gentle'],
        'mysterious': ['dark', 'mysterious', 'shadow', 'unknown', 'secret']
    };
    
    let mood = 'neutral';
    let maxCount = 0;
    for (const [moodType, keywords] of Object.entries(moodKeywords)) {
        const count = keywords.filter(kw => scriptText.toLowerCase().includes(kw)).length;
        if (count > maxCount) {
            maxCount = count;
            mood = moodType;
        }
    }
    
    return {
        scenes,
        locations: locations.length > 0 ? locations : ['Studio', 'Indoor'],
        characters: characters.length > 0 ? characters : ['Talent'],
        timeOfDay,
        mood,
        wordCount: scriptText.split(/\s+/).length
    };
}

// Generate Shot List from Script
function generateShotList(scriptAnalysis, theme) {
    const { scenes, locations, timeOfDay, mood } = scriptAnalysis;
    
    const shotTypes = [
        { type: 'Establishing Shot', description: 'Wide shot to set the scene' },
        { type: 'Medium Shot', description: 'Shows subject from waist up' },
        { type: 'Close-Up', description: 'Focus on subject details or face' },
        { type: 'Over-the-Shoulder', description: 'Shows perspective in conversation' },
        { type: 'Detail Shot', description: 'Extreme close-up of specific detail' }
    ];
    
    const shotList = [];
    
    scenes.forEach((scene, index) => {
        const sceneShots = [];
        
        // Add establishing shot for each scene
        sceneShots.push({
            shotNumber: shotList.length + 1,
            shotType: 'Establishing Shot',
            description: `Wide shot of ${locations[index % locations.length] || 'location'}`,
            camera: 'Wide Angle',
            movement: 'Static',
            lighting: getLightingSuggestion(timeOfDay, mood),
            duration: '5-10 sec'
        });
        
        // Add medium shot
        sceneShots.push({
            shotNumber: shotList.length + 2,
            shotType: 'Medium Shot',
            description: scene.substring(0, 80) + '...',
            camera: 'Standard Lens',
            movement: mood === 'energetic' ? 'Handheld/Dynamic' : 'Steady',
            lighting: getLightingSuggestion(timeOfDay, mood),
            duration: '10-15 sec'
        });
        
        // Add close-up
        sceneShots.push({
            shotNumber: shotList.length + 3,
            shotType: 'Close-Up',
            description: 'Emotional reaction or detail focus',
            camera: 'Portrait Lens',
            movement: 'Static',
            lighting: getLightingSuggestion(timeOfDay, mood),
            duration: '5-8 sec'
        });
        
        shotList.push(...sceneShots);
    });
    
    return shotList;
}

// Lighting Suggestions
function getLightingSuggestion(timeOfDay, mood) {
    const lightingSetups = {
        'morning-peaceful': '3-Point Lighting (Soft, Natural)',
        'morning-energetic': 'High-Key Lighting (Bright, Even)',
        'afternoon-dramatic': 'Rembrandt Lighting (Dramatic Shadows)',
        'evening-romantic': 'Butterfly Lighting (Soft, Flattering)',
        'night-mysterious': 'Low-Key Lighting (Dark, Moody)',
        'default': '3-Point Lighting (Standard)'
    };
    
    const key = `${timeOfDay}-${mood}`;
    return lightingSetups[key] || lightingSetups['default'];
}

// Extract Color Palette from Image
async function extractColorPalette(imagePath) {
    try {
        const palette = await Vibrant.from(imagePath).getPalette();
        
        const colors = {
            vibrant: palette.Vibrant ? palette.Vibrant.getHex() : '#FF6B6B',
            muted: palette.Muted ? palette.Muted.getHex() : '#95E1D3',
            darkVibrant: palette.DarkVibrant ? palette.DarkVibrant.getHex() : '#2C3E50',
            darkMuted: palette.DarkMuted ? palette.DarkMuted.getHex() : '#4A4A4A',
            lightVibrant: palette.LightVibrant ? palette.LightVibrant.getHex() : '#F8B500',
            lightMuted: palette.LightMuted ? palette.LightMuted.getHex() : '#E8E8E8'
        };
        
        return colors;
    } catch (error) {
        console.error('Color extraction error:', error);
        return {
            vibrant: '#FF6B6B',
            muted: '#95E1D3',
            darkVibrant: '#2C3E50',
            darkMuted: '#4A4A4A',
            lightVibrant: '#F8B500',
            lightMuted: '#E8E8E8'
        };
    }
}

// Generate Fashion Styling Suggestions
function generateStylingRecommendations(theme, mood, colors) {
    const stylingData = {
        'fashion': {
            'dramatic': {
                outfit: ['Bold structured pieces', 'Monochrome palette', 'Statement accessories'],
                fabrics: ['Leather', 'Silk', 'Wool'],
                accessories: ['Oversized jewelry', 'Bold belts', 'Structured bags']
            },
            'romantic': {
                outfit: ['Flowing dresses', 'Soft layers', 'Delicate details'],
                fabrics: ['Chiffon', 'Lace', 'Satin'],
                accessories: ['Pearl jewelry', 'Floral accents', 'Soft scarves']
            },
            'energetic': {
                outfit: ['Sporty elements', 'Bright colors', 'Dynamic cuts'],
                fabrics: ['Cotton', 'Jersey', 'Technical fabrics'],
                accessories: ['Sneakers', 'Caps', 'Sporty watches']
            }
        },
        'commercial': {
            outfit: ['Product-focused styling', 'Clean backgrounds', 'Minimal distractions'],
            lighting: 'Product lighting (soft boxes, even illumination)',
            props: ['Lifestyle props', 'Branded elements']
        }
    };
    
    const category = theme.toLowerCase().includes('fashion') ? 'fashion' : 'commercial';
    
    if (category === 'fashion') {
        return stylingData.fashion[mood] || stylingData.fashion['dramatic'];
    }
    
    return stylingData.commercial;
}

// ============= API ROUTES =============

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'AI Creative Platform Running',
        timestamp: new Date().toISOString()
    });
});

// Upload files (script, images, references)
app.post('/api/upload', upload.array('files', 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }
        
        const uploadedFiles = req.files.map(file => ({
            filename: file.filename,
            originalName: file.originalname,
            path: `/uploads/${file.filename}`,
            type: file.mimetype,
            size: file.size
        }));
        
        res.json({
            message: 'Files uploaded successfully',
            files: uploadedFiles
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Analyze Script and Generate Shot List
app.post('/api/analyze-script', async (req, res) => {
    try {
        const { scriptText, theme, projectType } = req.body;
        
        if (!scriptText) {
            return res.status(400).json({ error: 'Script text is required' });
        }
        
        // Analyze script with NLP
        const scriptAnalysis = analyzeScript(scriptText);
        
        // Generate shot list
        const shotList = generateShotList(scriptAnalysis, theme || 'general');
        
        // Generate lighting recommendations
        const lightingRecommendations = {
            primary: getLightingSuggestion(scriptAnalysis.timeOfDay, scriptAnalysis.mood),
            setup: `${scriptAnalysis.mood.charAt(0).toUpperCase() + scriptAnalysis.mood.slice(1)} lighting for ${scriptAnalysis.timeOfDay}`,
            equipment: [
                'Key Light (Main light source)',
                'Fill Light (Shadow reduction)',
                'Back Light (Subject separation)',
                'Practical Lights (Scene atmosphere)'
            ],
            tips: [
                `Ideal for ${scriptAnalysis.timeOfDay} scenes`,
                `Enhances ${scriptAnalysis.mood} mood`,
                'Use diffusers for softer shadows',
                'Consider color temperature (3200K-5600K)'
            ]
        };
        
        // Save shot list to file
        const shotListId = uuidv4();
        const shotListPath = path.join('outputs', 'shot-lists', `${shotListId}.json`);
        fs.writeFileSync(shotListPath, JSON.stringify({
            projectType,
            theme,
            scriptAnalysis,
            shotList,
            lightingRecommendations,
            generatedAt: new Date().toISOString()
        }, null, 2));
        
        res.json({
            message: 'Script analyzed successfully',
            analysis: scriptAnalysis,
            shotList,
            lightingRecommendations,
            downloadUrl: `/outputs/shot-lists/${shotListId}.json`
        });
        
    } catch (error) {
        console.error('Script analysis error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Analyze Images and Extract Color Palette
app.post('/api/analyze-image', async (req, res) => {
    try {
        const { filename } = req.body;
        
        if (!filename) {
            return res.status(400).json({ error: 'Filename is required' });
        }
        
        const imagePath = path.join('uploads', filename);
        
        if (!fs.existsSync(imagePath)) {
            return res.status(404).json({ error: 'Image not found' });
        }
        
        // Extract color palette
        const colorPalette = await extractColorPalette(imagePath);
        
        // Save palette
        const paletteId = uuidv4();
        const palettePath = path.join('outputs', 'color-palettes', `${paletteId}.json`);
        fs.writeFileSync(palettePath, JSON.stringify({
            sourceImage: filename,
            colors: colorPalette,
            generatedAt: new Date().toISOString()
        }, null, 2));
        
        res.json({
            message: 'Image analyzed successfully',
            colorPalette,
            downloadUrl: `/outputs/color-palettes/${paletteId}.json`
        });
        
    } catch (error) {
        console.error('Image analysis error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Generate Complete Pre-Production Package
app.post('/api/generate-package', async (req, res) => {
    try {
        const { scriptText, theme, images, projectType } = req.body;
        
        // Analyze script
        const scriptAnalysis = analyzeScript(scriptText || 'Default scene');
        
        // Generate shot list
        const shotList = generateShotList(scriptAnalysis, theme);
        
        // Get lighting suggestions
        const lightingSuggestions = {
            primary: getLightingSuggestion(scriptAnalysis.timeOfDay, scriptAnalysis.mood),
            timeOfDay: scriptAnalysis.timeOfDay,
            mood: scriptAnalysis.mood
        };
        
        // Extract color palettes from images
        let colorPalettes = [];
        if (images && images.length > 0) {
            for (const image of images) {
                const imagePath = path.join('uploads', image);
                if (fs.existsSync(imagePath)) {
                    const palette = await extractColorPalette(imagePath);
                    colorPalettes.push({
                        source: image,
                        colors: palette
                    });
                }
            }
        } else {
            // Default palette
            colorPalettes = [{
                source: 'default',
                colors: {
                    vibrant: '#FF6B6B',
                    muted: '#95E1D3',
                    darkVibrant: '#2C3E50',
                    darkMuted: '#4A4A4A',
                    lightVibrant: '#F8B500',
                    lightMuted: '#E8E8E8'
                }
            }];
        }
        
        // Generate styling recommendations
        const stylingRecommendations = generateStylingRecommendations(
            theme || 'fashion',
            scriptAnalysis.mood,
            colorPalettes[0].colors
        );
        
        // Create complete package
        const packageId = uuidv4();
        const packageData = {
            projectId: packageId,
            projectType: projectType || 'Video Production',
            theme: theme || 'General',
            generatedAt: new Date().toISOString(),
            scriptAnalysis,
            shotList,
            lightingSuggestions,
            colorPalettes,
            stylingRecommendations,
            moodBoard: {
                mood: scriptAnalysis.mood,
                timeOfDay: scriptAnalysis.timeOfDay,
                suggestedReferences: [
                    'Pinterest boards for similar themes',
                    'Film references matching the mood',
                    'Fashion lookbooks for styling'
                ]
            }
        };
        
        // Save complete package
        const packagePath = path.join('outputs', `package-${packageId}.json`);
        fs.writeFileSync(packagePath, JSON.stringify(packageData, null, 2));
        
        res.json({
            message: 'Pre-production package generated successfully',
            package: packageData,
            downloadUrl: `/outputs/package-${packageId}.json`
        });
        
    } catch (error) {
        console.error('Package generation error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Get all projects
app.get('/api/projects', (req, res) => {
    try {
        const outputFiles = fs.readdirSync('outputs')
            .filter(f => f.startsWith('package-') && f.endsWith('.json'))
            .map(filename => {
                const filePath = path.join('outputs', filename);
                const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                return {
                    id: data.projectId,
                    theme: data.theme,
                    projectType: data.projectType,
                    createdAt: data.generatedAt,
                    downloadUrl: `/outputs/${filename}`
                };
            });
        
        res.json({ projects: outputFiles });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= HUGGING FACE IMAGE API =================
// ================= SIMPLE IMAGE API (WORKING) =================
app.post('/api/generate-image', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: "Prompt required"
            });
        }

        console.log("🎨 Generating image:", prompt);

        // ✅ Free instant image generation
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

        res.json({
            success: true,
            image: imageUrl
        });

    } catch (error) {
        console.error("❌ IMAGE ERROR:", error.message);

        res.status(500).json({
            success: false,
            error: "Image generation failed"
        });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`\n🎬 ================================`);
    console.log(`🎨 AI Creative Platform Backend`);
    console.log(`🎬 ================================`);
    console.log(`🚀 Server: http://localhost:${PORT}`);

    // ✅ ADD THIS LINE
    console.log(`🔑 API KEY LOADED:`, process.env.GEMINI_API_KEY ? "YES" : "NO");
    console.log("🖼️ HF:", process.env.HUGGINGFACE_API_KEY ? "YES" : "NO");

    console.log(`📁 Uploads: ${path.resolve('uploads')}`);
    console.log(`📦 Outputs: ${path.resolve('outputs')}`);
    console.log(`✨ Features:`);
    console.log(`   - Script Analysis (NLP)`);
    console.log(`   - Shot List Generation`);
    console.log(`   - Color Palette Extraction`);
    console.log(`   - Lighting Suggestions`);
    console.log(`   - Styling Recommendations`);
    console.log(`🎬 ================================\n`);
});
