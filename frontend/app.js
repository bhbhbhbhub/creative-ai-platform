console.log("APP JS LOADED");
// API Configuration
const API_URL = 'http://localhost:5000/api';

// State
let uploadedFiles = [];
let currentProject = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    checkServerStatus();
});

// Setup Event Listeners
function setupEventListeners() {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('fileInput');
    const generateBtn = document.getElementById('generateBtn');

    // File upload handlers
    fileUploadArea.addEventListener('click', () => fileInput.click());
    
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#6366f1';
        fileUploadArea.style.background = 'rgba(99, 102, 241, 0.1)';
    });

    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.style.borderColor = '';
        fileUploadArea.style.background = '';
    });

    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '';
        fileUploadArea.style.background = '';
        handleFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    // Generate button
    generateBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log("BUTTON CLICKED");
        generatePreProductionPackage(e);
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Check Server Status
async function checkServerStatus() {
    try {
        const response = await fetch(`${API_URL}/health`);
        const data = await response.json();
        console.log('✅ Server Status:', data);
    } catch (error) {
        console.warn('⚠️ Backend server not running. Please start the server first.');
        showNotification('Backend server not connected. Start server with: npm start', 'warning');
    }
}

// Handle File Upload
function handleFiles(files) {
    const fileList = document.getElementById('fileList');
    
    Array.from(files).forEach(file => {
        // Check if file already uploaded
        if (uploadedFiles.some(f => f.name === file.name)) {
            showNotification(`${file.name} already added`, 'warning');
            return;
        }

        uploadedFiles.push(file);
        
        // Add to UI
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <div class="file-item-name">
                <i class="fas fa-file"></i>
                <span>${file.name}</span>
                <small>(${formatFileSize(file.size)})</small>
            </div>
            <button class="file-item-remove" onclick="removeFile('${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;
        fileList.appendChild(fileItem);
    });

    showNotification(`${files.length} file(s) added`, 'success');
}

// Remove File
function removeFile(filename) {
    uploadedFiles = uploadedFiles.filter(f => f.name !== filename);
    
    // Update UI
    const fileList = document.getElementById('fileList');
    const items = fileList.querySelectorAll('.file-item');
    items.forEach(item => {
        if (item.textContent.includes(filename)) {
            item.remove();
        }
    });
    
    showNotification('File removed', 'info');
}

// Upload Files to Server
async function uploadFilesToServer() {
    if (uploadedFiles.length === 0) {
        return { files: [] };
    }

    const formData = new FormData();
    uploadedFiles.forEach(file => {
        formData.append('files', file);
    });

    try {
        const response = await fetch(`${API_URL}/upload`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Upload failed');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Upload error:', error);
        throw error;
    }
}

// Generate Pre-Production Package
async function generatePreProductionPackage(e) {
    if (e) e.preventDefault();

    const generateBtn = document.getElementById('generateBtn');
    const loadingState = document.getElementById('loadingState');
    const results = document.getElementById('results');

    // Get form data
    const projectType = document.getElementById('projectType')?.value || '';
    const theme = document.getElementById('theme')?.value || 'General';
    const scriptText = document.getElementById('scriptText')?.value || '';

    // Validation
    if (!scriptText && uploadedFiles.length === 0) {
        showNotification('Please provide a script or upload reference images', 'error');
        return;
    }

    // Disable button
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';

    // Show loading
    loadingState.style.display = 'block';
    results.innerHTML = '';

    try {
        animateProgressSteps();

        // Upload files
        let uploadedFileData = { files: [] };
        if (uploadedFiles.length > 0) {
            updateProgressStep(1, 'Uploading files...');
            uploadedFileData = await uploadFilesToServer();
        }

        const imageFiles = uploadedFileData.files
            .filter(f => f.type.startsWith('image/'))
            .map(f => f.filename);

        // Generate package
        updateProgressStep(2, 'Analyzing with AI...');

        const response = await fetch(`${API_URL}/generate-package`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                scriptText,
                theme,
                images: imageFiles,
                projectType
            })
        });

        if (!response.ok) {
            throw new Error('Package generation failed');
        }

        const data = await response.json();
        currentProject = data.package;

        // 🔥 Generate Image (safe)
        updateProgressStep(3, 'Generating AI image...');
        let imageData = null;

        try {
            const imageResponse = await fetch(`${API_URL}/generate-image`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: scriptText + " " + theme
                })
            });

            if (imageResponse.ok) {
                imageData = await imageResponse.json();
            } else {
                console.warn("Image API failed but continuing...");
            }

        } catch (err) {
            console.warn("Image generation failed, but app continues");
        }

        // Display results
        setTimeout(() => {
            loadingState.style.display = 'none';

            displayResults(data.package);

            // ✅ Show image ONLY if available
            if (imageData && imageData.success) {
                results.innerHTML += `
                    <div style="margin-top:20px; text-align:center;">
                        <h3>🎨 AI Generated Image</h3>
                        <img src="${imageData.image}" 
                             style="width:300px; border-radius:10px; margin-top:10px;" />
                    </div>
                `;
            }

            showNotification('Pre-production package generated successfully!', 'success');

        }, 800);

    } catch (error) {
        console.error('Generation error:', error);

        loadingState.style.display = 'none';

        results.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle" style="color: #ef4444;"></i>
                <p style="color: #ef4444;">Generation Failed</p>
                <small>${error.message}</small>
                <small style="display:block; margin-top:1rem;">
                    Check backend or API key
                </small>
            </div>
        `;

        showNotification('Failed to generate package', 'error');

    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Pre-Production Package';
    }
}
// Animate Progress Steps
function animateProgressSteps() {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, index) => {
        setTimeout(() => {
            step.classList.add('active');
        }, index * 800);
    });
}

// Update Progress Step
function updateProgressStep(index, text) {
    const steps = document.querySelectorAll('.progress-step');
    if (steps[index]) {
        steps[index].textContent = text;
        steps[index].classList.add('active');
    }
}

// Display Results
function displayResults(packageData) {
    const results = document.getElementById('results');
    
    let html = '<div class="results-wrapper">';

    // Script Analysis
    if (packageData.scriptAnalysis) {
        html += `
            <div class="result-section">
                <h4><i class="fas fa-chart-bar"></i> Script Analysis</h4>
                <div class="result-card">
                    <p><strong>Mood:</strong> <span class="badge">${capitalize(packageData.scriptAnalysis.mood)}</span></p>
                    <p><strong>Time of Day:</strong> ${capitalize(packageData.scriptAnalysis.timeOfDay)}</p>
                    <p><strong>Word Count:</strong> ${packageData.scriptAnalysis.wordCount}</p>
                    <p><strong>Detected Locations:</strong> ${packageData.scriptAnalysis.locations.join(', ')}</p>
                    ${packageData.scriptAnalysis.characters.length > 0 ? 
                        `<p><strong>Characters:</strong> ${packageData.scriptAnalysis.characters.join(', ')}</p>` : ''}
                </div>
            </div>
        `;
    }

    // Shot List
    if (packageData.shotList && packageData.shotList.length > 0) {
        html += `
            <div class="result-section">
                <h4><i class="fas fa-list-ol"></i> Shot List (${packageData.shotList.length} Shots)</h4>
        `;
        
        packageData.shotList.slice(0, 6).forEach(shot => {
            html += `
                <div class="shot-item">
                    <h5>Shot ${shot.shotNumber}: ${shot.shotType}</h5>
                    <p>${shot.description}</p>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-muted);">
                        <div><strong>Camera:</strong> ${shot.camera}</div>
                        <div><strong>Movement:</strong> ${shot.movement}</div>
                        <div><strong>Lighting:</strong> ${shot.lighting}</div>
                        <div><strong>Duration:</strong> ${shot.duration}</div>
                    </div>
                </div>
            `;
        });
        
        if (packageData.shotList.length > 6) {
            html += `<p style="text-align: center; color: var(--text-muted); margin-top: 1rem;">
                ... and ${packageData.shotList.length - 6} more shots (download full package)
            </p>`;
        }
        
        html += '</div>';
    }

    // Lighting Suggestions
    if (packageData.lightingSuggestions) {
        html += `
            <div class="result-section">
                <h4><i class="fas fa-lightbulb"></i> Lighting Recommendations</h4>
                <div class="result-card">
                    <p><strong>Primary Setup:</strong> ${packageData.lightingSuggestions.primary}</p>
                    <p style="color: var(--text-secondary); margin-top: 0.5rem;">
                        Optimized for ${packageData.lightingSuggestions.timeOfDay} scenes with a 
                        ${packageData.lightingSuggestions.mood} mood
                    </p>
                </div>
            </div>
        `;
    }

    // Color Palettes
    if (packageData.colorPalettes && packageData.colorPalettes.length > 0) {
        html += `
            <div class="result-section">
                <h4><i class="fas fa-palette"></i> Color Palettes</h4>
        `;
        
        packageData.colorPalettes.forEach((palette, index) => {
            html += `
                <div class="result-card">
                    <p style="margin-bottom: 1rem;"><strong>Source:</strong> ${palette.source}</p>
                    <div class="color-palette">
                        ${Object.entries(palette.colors).map(([name, hex]) => `
                            <div class="color-swatch">
                                <div class="color-box" style="background: ${hex};"></div>
                                <div class="color-label">${capitalize(name.replace(/([A-Z])/g, ' $1'))}</div>
                                <div class="color-hex">${hex}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
    }

    // Styling Recommendations
    if (packageData.stylingRecommendations) {
        html += `
            <div class="result-section">
                <h4><i class="fas fa-shirt"></i> Styling Recommendations</h4>
                <div class="result-card">
        `;
        
        if (packageData.stylingRecommendations.outfit) {
            html += `
                <p><strong>Outfit Suggestions:</strong></p>
                <ul style="margin-left: 1.5rem; color: var(--text-secondary);">
                    ${packageData.stylingRecommendations.outfit.map(item => `<li>${item}</li>`).join('')}
                </ul>
            `;
        }
        
        if (packageData.stylingRecommendations.fabrics) {
            html += `
                <p style="margin-top: 1rem;"><strong>Recommended Fabrics:</strong></p>
                <ul style="margin-left: 1.5rem; color: var(--text-secondary);">
                    ${packageData.stylingRecommendations.fabrics.map(item => `<li>${item}</li>`).join('')}
                </ul>
            `;
        }
        
        if (packageData.stylingRecommendations.accessories) {
            html += `
                <p style="margin-top: 1rem;"><strong>Accessories:</strong></p>
                <ul style="margin-left: 1.5rem; color: var(--text-secondary);">
                    ${packageData.stylingRecommendations.accessories.map(item => `<li>${item}</li>`).join('')}
                </ul>
            `;
        }
        
        html += '</div></div>';
    }

    // Download Button
    html += `
        <div style="text-align: center; margin-top: 2rem;">
            <button onclick="downloadPackage()" class="btn-primary" style="border: none; cursor: pointer;">
                <i class="fas fa-download"></i> Download Complete Package (JSON)
            </button>
        </div>
    `;

    html += '</div>';
    results.innerHTML = html;
}

// Download Package
function downloadPackage() {
    if (!currentProject) {
        showNotification('No project to download', 'error');
        return;
    }

    const dataStr = JSON.stringify(currentProject, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `creative-project-${currentProject.projectId}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showNotification('Package downloaded successfully!', 'success');
}

// Utility Functions
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;

    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#6366f1'
    };

    notification.style.background = colors[type] || colors.info;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('🎬 AI Creative Platform Frontend Loaded');
console.log('📡 Connecting to:', API_URL);
