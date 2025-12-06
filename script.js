// Game categories data
const gameCategories = {
    genres: [
        { id: 'action', name: 'Action', description: 'Fast-paced, reflex-based gameplay' },
        { id: 'platformer', name: 'Platformer', description: 'Jumping and navigating platforms' },
        { id: 'shooter', name: 'Shooter (FPS/TPS)', description: 'First or third-person shooting combat' },
        { id: 'fighting', name: 'Fighting', description: 'One-on-one combat games' },
        { id: 'adventure', name: 'Adventure', description: 'Story-driven exploration and puzzles' },
        { id: 'rpg', name: 'RPG', description: 'Role-playing with character progression' },
        { id: 'simulation', name: 'Simulation', description: 'Real-world activity simulation' },
        { id: 'strategy', name: 'Strategy', description: 'Tactical planning and resource management' },
        { id: 'puzzle', name: 'Puzzle', description: 'Logic and problem-solving challenges' },
        { id: 'sports', name: 'Sports', description: 'Athletic competition simulations' },
        { id: 'racing', name: 'Racing', description: 'Vehicle racing games' },
        { id: 'survival', name: 'Survival', description: 'Resource management in hostile environments' },
        { id: 'horror', name: 'Horror', description: 'Fear and suspense-focused games' }
    ],
    
    modes: [
        { id: 'single', name: 'Single-player', description: 'Play alone' },
        { id: 'local', name: 'Local Multiplayer', description: 'Shared screen multiplayer' },
        { id: 'online-coop', name: 'Online Co-op', description: 'Cooperative online play' },
        { id: 'online-pvp', name: 'Online PvP', description: 'Competitive online play' },
        { id: 'mmo', name: 'MMO', description: 'Massively multiplayer online' },
        { id: 'async', name: 'Asynchronous', description: 'Turn-based at your own pace' }
    ],
    
    styles: [
        { id: 'realistic', name: 'Realistic', description: 'Lifelike graphics and visuals' },
        { id: 'stylized', name: 'Stylized', description: 'Artistic, non-realistic style' },
        { id: 'anime', name: 'Cel-Shaded/Anime', description: 'Anime-inspired visuals' },
        { id: 'pixel', name: 'Pixel Art/Retro', description: 'Retro pixel graphics' },
        { id: 'lowpoly', name: 'Low-Poly', description: 'Simplified geometric style' },
        { id: 'surreal', name: 'Surreal/Abstract', description: 'Dreamlike, abstract visuals' }
    ],
    
    platforms: [
        { id: 'pc', name: 'PC', description: 'Personal Computer gaming' },
        { id: 'console', name: 'Console', description: 'PlayStation, Xbox, Nintendo' },
        { id: 'mobile', name: 'Mobile', description: 'Smartphone and tablet gaming' },
        { id: 'handheld', name: 'Handheld', description: 'Portable gaming devices' },
        { id: 'arcade', name: 'Arcade', description: 'Arcade cabinet gaming' },
        { id: 'vr', name: 'VR/AR', description: 'Virtual and Augmented Reality' },
        { id: 'web', name: 'Web/Browser', description: 'Browser-based games' }
    ]
};

// User selections
let userSelections = {
    genres: [],
    modes: [],
    styles: [],
    platforms: []
};

// Current section index
let currentSection = 0;
const sections = ['section-genre', 'section-mode', 'section-style', 'section-platform'];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Populate all option cards
    populateOptions('genre-options', gameCategories.genres, 'genres');
    populateOptions('mode-options', gameCategories.modes, 'modes');
    populateOptions('style-options', gameCategories.styles, 'styles');
    populateOptions('platform-options', gameCategories.platforms, 'platforms');
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Update progress bar
    updateProgressBar();
});

// Populate option cards
function populateOptions(containerId, options, category) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    options.forEach(option => {
        const card = document.createElement('div');
        card.className = 'option-card';
        card.dataset.id = option.id;
        card.dataset.category = category;
        
        card.innerHTML = `
            <h3>${option.name}</h3>
            <p>${option.description}</p>
        `;
        
        card.addEventListener('click', () => toggleSelection(card, category, option.id));
        container.appendChild(card);
    });
}

// Toggle selection of an option
function toggleSelection(card, category, id) {
    const index = userSelections[category].indexOf(id);
    
    if (index === -1) {
        // Add to selections
        userSelections[category].push(id);
        card.classList.add('selected');
    } else {
        // Remove from selections
        userSelections[category].splice(index, 1);
        card.classList.remove('selected');
    }
    
    // Update UI if we're on the last section
    if (currentSection === sections.length - 1) {
        updateFinishButton();
    }
}

// Update progress bar
function updateProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    const steps = document.querySelectorAll('.step');
    
    // Calculate progress percentage
    const progressPercentage = ((currentSection + 1) / sections.length) * 100;
    
    // Update CSS variable
    document.documentElement.style.setProperty('--progress-width', `${progressPercentage}%`);
    
    // Update active step
    steps.forEach((step, index) => {
        if (index <= currentSection) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').style.display = currentSection === 0 ? 'none' : 'flex';
    document.getElementById('nextBtn').style.display = currentSection === sections.length - 1 ? 'none' : 'flex';
    document.getElementById('finishBtn').style.display = currentSection === sections.length - 1 ? 'flex' : 'none';
}

// Navigate to next section
function nextSection() {
    if (currentSection < sections.length - 1) {
        // Hide current section
        document.getElementById(sections[currentSection]).classList.remove('active');
        
        // Show next section
        currentSection++;
        document.getElementById(sections[currentSection]).classList.add('active');
        
        // Update progress
        updateProgressBar();
        updateFinishButton();
    }
}

// Navigate to previous section
function prevSection() {
    if (currentSection > 0) {
        // Hide current section
        document.getElementById(sections[currentSection]).classList.remove('active');
        
        // Show previous section
        currentSection--;
        document.getElementById(sections[currentSection]).classList.add('active');
        
        // Update progress
        updateProgressBar();
    }
}

// Update finish button state
function updateFinishButton() {
    const finishBtn = document.getElementById('finishBtn');
    const totalSelections = Object.values(userSelections).flat().length;
    
    if (totalSelections === 0) {
        finishBtn.disabled = true;
        finishBtn.style.opacity = '0.5';
        finishBtn.style.cursor = 'not-allowed';
    } else {
        finishBtn.disabled = false;
        finishBtn.style.opacity = '1';
        finishBtn.style.cursor = 'pointer';
    }
}

// Show results and generate document
function showResults() {
    // Hide selection sections
    sections.forEach(section => {
        document.getElementById(section).classList.remove('active');
    });
    
    // Show results section
    const resultsSection = document.getElementById('results-section');
    resultsSection.style.display = 'block';
    
    // Update timestamp
    const now = new Date();
    document.getElementById('timestamp').textContent = 
        `Generated on ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;
    
    // Update selected items display
    updateSelectedItemsDisplay();
    
    // Calculate stats
    const totalSelections = Object.values(userSelections).flat().length;
    document.getElementById('total-selections').textContent = totalSelections;
    
    // Generate profile ID
    const profileId = generateProfileId();
    document.getElementById('profile-id').textContent = profileId;
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Update selected items display
function updateSelectedItemsDisplay() {
    // Helper function to create item list
    function createItemsList(category, containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        const categoryData = gameCategories[category];
        const selectedIds = userSelections[category];
        
        selectedIds.forEach(id => {
            const item = categoryData.find(item => item.id === id);
            if (item) {
                const span = document.createElement('span');
                span.className = 'selected-item';
                span.textContent = item.name;
                container.appendChild(span);
            }
        });
        
        // If no selections, show message
        if (selectedIds.length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'No selections made';
            emptyMsg.style.color = '#b8b8d1';
            emptyMsg.style.fontStyle = 'italic';
            container.appendChild(emptyMsg);
        }
    }
    
    // Update all categories
    createItemsList('genres', 'selected-genres-list');
    createItemsList('modes', 'selected-modes-list');
    createItemsList('styles', 'selected-styles-list');
    createItemsList('platforms', 'selected-platforms-list');
}

// Generate a unique profile ID
function generateProfileId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'GAMER-';
    
    for (let i = 0; i < 6; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return id;
}

// Generate and download the document
function generateDocument() {
    // Create document content
    const now = new Date();
    const timestamp = now.toLocaleString();
    const profileId = document.getElementById('profile-id').textContent;
    
    // Get category names for display
    function getCategoryNames(category, ids) {
        return ids.map(id => {
            const item = gameCategories[category].find(item => item.id === id);
            return item ? item.name : id;
        }).join(', ');
    }
    
    const documentContent = `
GAME PROFILE DOCUMENT
===============================
Profile ID: ${profileId}
Generated: ${timestamp}

YOUR GAME PREFERENCES
===============================

1. SELECTED GENRES:
   ${getCategoryNames('genres', userSelections.genres) || 'None selected'}

2. SELECTED PLAY MODES:
   ${getCategoryNames('modes', userSelections.modes) || 'None selected'}

3. SELECTED ART STYLES:
   ${getCategoryNames('styles', userSelections.styles) || 'None selected'}

4. SELECTED PLATFORMS:
   ${getCategoryNames('platforms', userSelections.platforms) || 'None selected'}

SUMMARY:
===============================
Total Selections: ${Object.values(userSelections).flat().length}
Profile Strength: ${calculateProfileStrength()}%

RECOMMENDATIONS:
===============================
Based on your selections, you might enjoy games that combine:
- ${getCategoryNames('genres', userSelections.genres.slice(0, 2)) || 'Various genres'}
- ${getCategoryNames('modes', userSelections.modes.slice(0, 1)) || 'Different play modes'}
- Playable on: ${getCategoryNames('platforms', userSelections.platforms.slice(0, 2)) || 'Multiple platforms'}

NOTES:
===============================
This profile was generated using the Game Genre Selector tool.
Keep this document for reference when looking for new games
or discussing preferences with friends.

--------------------------------
© ${now.getFullYear()} Game Genre Selector | https://github.com
    `;
    
    // Create and download the file
    const blob = new Blob([documentContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GameProfile_${profileId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Calculate profile strength percentage
function calculateProfileStrength() {
    const totalPossible = Object.keys(gameCategories).reduce((total, category) => {
        return total + gameCategories[category].length;
    }, 0);
    
    const totalSelected = Object.values(userSelections).flat().length;
    const percentage = Math.min(Math.round((totalSelected / totalPossible) * 100), 100);
    
    return percentage;
}

// Initialize all event listeners
function initializeEventListeners() {
    // Navigation buttons
    document.getElementById('nextBtn').addEventListener('click', nextSection);
    document.getElementById('prevBtn').addEventListener('click', prevSection);
    document.getElementById('finishBtn').addEventListener('click', showResults);
    
    // Results section buttons
    document.getElementById('downloadBtn').addEventListener('click', generateDocument);
    document.getElementById('printBtn').addEventListener('click', () => window.print());
    document.getElementById('resetBtn').addEventListener('click', resetSelections);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            if (currentSection < sections.length - 1) {
                nextSection();
            }
        } else if (e.key === 'ArrowLeft') {
            if (currentSection > 0) {
                prevSection();
            }
        } else if (e.key === 'Enter' && currentSection === sections.length - 1) {
            const totalSelections = Object.values(userSelections).flat().length;
            if (totalSelections > 0) {
                showResults();
            }
        }
    });
}

// Reset all selections
function resetSelections() {
    // Reset user selections
    userSelections = {
        genres: [],
        modes: [],
        styles: [],
        platforms: []
    };
    
    // Reset UI
    document.querySelectorAll('.option-card.selected').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Hide results section
    document.getElementById('results-section').style.display = 'none';
    
    // Go back to first section
    currentSection = 0;
    sections.forEach((section, index) => {
        const element = document.getElementById(section);
        if (index === 0) {
            element.classList.add('active');
        } else {
            element.classList.remove('active');
        }
    });
    
    // Update progress
    updateProgressBar();
    updateFinishButton();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
