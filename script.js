// ==================== CONFIGURATION ====================
const avatarData = {
    male: {
        hair: [
            { id: 'male_hair1', name: 'Short', color: '#8B4513' },
            { id: 'male_hair2', name: 'Crew Cut', color: '#2C1810' },
            { id: 'male_hair3', name: 'Spiky', color: '#FF6B6B' },
            { id: 'male_hair4', name: 'Messy', color: '#DAA520' },
            { id: 'male_hair5', name: 'Side Part', color: '#4A90E2' },
            { id: 'male_hair6', name: 'Mohawk', color: '#9B59B6' }
        ],
        outfit: [
            { id: 'male_outfit1', name: 'T-Shirt', color: '#3498DB' },
            { id: 'male_outfit2', name: 'Hoodie', color: '#E74C3C' },
            { id: 'male_outfit3', name: 'Suit', color: '#2C3E50' },
            { id: 'male_outfit4', name: 'Tank', color: '#1ABC9C' },
            { id: 'male_outfit5', name: 'Polo', color: '#F39C12' },
            { id: 'male_outfit6', name: 'Sweater', color: '#9B59B6' }
        ],
        accessory: [
            { id: 'male_accessory1', name: 'Glasses', color: '#2C3E50' },
            { id: 'male_accessory2', name: 'Sunglasses', color: '#000000' },
            { id: 'male_accessory3', name: 'Cap', color: '#E67E22' },
            { id: 'male_accessory4', name: 'Headphones', color: '#34495E' },
            { id: 'male_accessory5', name: 'Watch', color: '#C0C0C0' },
            { id: 'male_accessory6', name: 'Bow Tie', color: '#E74C3C' }
        ]
    },
    female: {
        hair: [
            { id: 'female_hair1', name: 'Long Straight', color: '#8B4513' },
            { id: 'female_hair2', name: 'Wavy', color: '#DAA520' },
            { id: 'female_hair3', name: 'Curly', color: '#2C1810' },
            { id: 'female_hair4', name: 'Ponytail', color: '#FF6B6B' },
            { id: 'female_hair5', name: 'Bun', color: '#4A90E2' },
            { id: 'female_hair6', name: 'Bob Cut', color: '#9B59B6' }
        ],
        outfit: [
            { id: 'female_outfit1', name: 'Dress', color: '#E91E63' },
            { id: 'female_outfit2', name: 'Blouse', color: '#F39C12' },
            { id: 'female_outfit3', name: 'Sweater', color: '#9B59B6' },
            { id: 'female_outfit4', name: 'Tank Top', color: '#1ABC9C' },
            { id: 'female_outfit5', name: 'Jacket', color: '#2C3E50' },
            { id: 'female_outfit6', name: 'T-Shirt', color: '#3498DB' }
        ],
        accessory: [
            { id: 'female_accessory1', name: 'Glasses', color: '#2C3E50' },
            { id: 'female_accessory2', name: 'Sunglasses', color: '#000000' },
            { id: 'female_accessory3', name: 'Headband', color: '#E91E63' },
            { id: 'female_accessory4', name: 'Earrings', color: '#FFD700' },
            { id: 'female_accessory5', name: 'Necklace', color: '#C0C0C0' },
            { id: 'female_accessory6', name: 'Bow', color: '#FF69B4' }
        ]
    },
    background: [
        { id: 'bg1', name: 'Sunset', gradient: 'linear-gradient(180deg, #FF6B6B 0%, #FFE66D 100%)' },
        { id: 'bg2', name: 'Ocean', gradient: 'linear-gradient(180deg, #4FACFE 0%, #00F2FE 100%)' },
        { id: 'bg3', name: 'Forest', gradient: 'linear-gradient(180deg, #56AB2F 0%, #A8E063 100%)' },
        { id: 'bg4', name: 'Galaxy', gradient: 'linear-gradient(180deg, #2C3E50 0%, #4CA1AF 100%)' },
        { id: 'bg5', name: 'Candy', gradient: 'linear-gradient(180deg, #F857A6 0%, #FF5858 100%)' },
        { id: 'bg6', name: 'Retro', gradient: 'linear-gradient(180deg, #FDC830 0%, #F37335 100%)' }
    ]
};

// ==================== STATE MANAGEMENT ====================
let currentGender = 'male';
let currentSelection = {
    hair: 'male_hair1',
    outfit: 'male_outfit1',
    accessory: 'male_accessory1',
    background: 'bg1'
};

let soundEnabled = false;
let isDarkTheme = false;

// ==================== SOUND EFFECTS ====================
const playSound = (frequency = 440, duration = 100) => {
    if (!soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (e) {
        console.log('Audio not supported');
    }
};

// ==================== SVG GENERATORS ====================

// Hair SVG Generator
const generateHairSVG = (hairData) => {
    const isFemale = hairData.id.startsWith('female');
    
    const maleStyles = {
        male_hair1: `<rect x="25" y="10" width="50" height="30" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="20" y="15" width="10" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="70" y="15" width="10" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_hair2: `<rect x="25" y="12" width="50" height="25" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_hair3: `<polygon points="30,5 35,20 25,20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <polygon points="45,2 50,20 40,20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <polygon points="55,2 60,20 50,20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <polygon points="70,5 75,20 65,20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="25" y="18" width="50" height="15" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_hair4: `<circle cx="30" cy="15" r="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <circle cx="45" cy="12" r="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <circle cx="55" cy="12" r="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <circle cx="70" cy="15" r="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="25" y="15" width="50" height="25" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_hair5: `<rect x="25" y="10" width="50" height="30" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="20" y="15" width="10" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="70" y="15" width="10" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="35" y="15" width="30" height="3" fill="#000000" opacity="0.2"/>`,
        
        male_hair6: `<rect x="43" y="5" width="14" height="30" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <polygon points="43,5 50,0 57,5" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="30" y="20" width="13" height="15" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                     <rect x="57" y="20" width="13" height="15" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`
    };
    
    const femaleStyles = {
        female_hair1: `<path d="M 20 20 Q 15 40 20 55 L 25 55 L 25 20 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <path d="M 80 20 Q 85 40 80 55 L 75 55 L 75 20 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="10" width="50" height="40" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_hair2: `<path d="M 20 20 Q 18 35 22 50 Q 20 40 25 55 L 30 50 L 30 20 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <path d="M 80 20 Q 82 35 78 50 Q 80 40 75 55 L 70 50 L 70 20 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="10" width="50" height="35" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <ellipse cx="35" cy="25" rx="5" ry="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="1"/>
                       <ellipse cx="65" cy="25" rx="5" ry="8" fill="${hairData.color}" stroke="#2C3E50" stroke-width="1"/>`,
        
        female_hair3: `<circle cx="25" cy="18" r="9" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <circle cx="40" cy="14" r="9" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <circle cx="50" cy="13" r="9" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <circle cx="60" cy="14" r="9" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <circle cx="75" cy="18" r="9" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="22" y="18" width="56" height="30" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_hair4: `<rect x="25" y="10" width="50" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <circle cx="50" cy="30" r="15" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="45" y="18" width="10" height="12" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_hair5: `<circle cx="50" cy="8" r="15" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="15" width="50" height="20" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_hair6: `<path d="M 25 15 L 25 35 L 20 35 Q 22 25 25 15 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <path d="M 75 15 L 75 35 L 80 35 Q 78 25 75 15 Z" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="12" width="50" height="25" fill="${hairData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="35" width="50" height="3" fill="${hairData.color}" stroke="#2C3E50" stroke-width="1"/>`
    };
    
    const styles = isFemale ? femaleStyles : maleStyles;
    
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        ${styles[hairData.id] || ''}
    </svg>`;
};

// Outfit SVG Generator
const generateOutfitSVG = (outfitData) => {
    const isFemale = outfitData.id.startsWith('female');
    
    const maleStyles = {
        male_outfit1: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_outfit2: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="10" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="75" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <path d="M 35 45 L 35 55 L 65 55 L 65 45 Q 50 50 35 45" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_outfit3: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="45" y="55" width="10" height="40" fill="#FFFFFF" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="40" y="60" width="6" height="6" fill="#FFD700" stroke="#2C3E50" stroke-width="1"/>`,
        
        male_outfit4: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="25" y="55" width="10" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="65" y="55" width="10" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_outfit5: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="47" y="58" width="6" height="8" fill="#FFFFFF" stroke="#2C3E50" stroke-width="1"/>`,
        
        male_outfit6: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="10" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="75" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                       <rect x="30" y="65" width="40" height="3" fill="#FFFFFF" opacity="0.4"/>
                       <rect x="30" y="75" width="40" height="3" fill="#FFFFFF" opacity="0.4"/>`
    };
    
    const femaleStyles = {
        female_outfit1: `<path d="M 25 55 L 25 85 Q 50 95 75 85 L 75 55 Z" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="10" y="55" width="15" height="30" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="75" y="55" width="15" height="30" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="35" y="60" width="30" height="4" fill="#FFFFFF" opacity="0.6"/>`,
        
        female_outfit2: `<rect x="25" y="55" width="50" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <circle cx="50" cy="62" r="3" fill="#FFFFFF" opacity="0.8"/>`,
        
        female_outfit3: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="10" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="75" y="55" width="15" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="30" y="68" width="40" height="3" fill="#FFFFFF" opacity="0.4"/>`,
        
        female_outfit4: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="25" y="55" width="10" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="65" y="55" width="10" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_outfit5: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="45" y="55" width="10" height="35" fill="#2C3E50" stroke="#2C3E50" stroke-width="1"/>`,
        
        female_outfit6: `<rect x="25" y="55" width="50" height="40" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="10" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>
                         <rect x="75" y="55" width="15" height="35" fill="${outfitData.color}" stroke="#2C3E50" stroke-width="2"/>`
    };
    
    const styles = isFemale ? femaleStyles : maleStyles;
    
    // Face elements (same for both)
    const faceElements = `
        <!-- Face/Head Base -->
        <circle cx="50" cy="45" r="20" fill="#FFD8A8" stroke="#2C3E50" stroke-width="2"/>
        <!-- Eyes -->
        <circle cx="43" cy="42" r="3" fill="#2C3E50"/>
        <circle cx="57" cy="42" r="3" fill="#2C3E50"/>
        <!-- Smile -->
        <path d="M 42 50 Q 50 54 58 50" stroke="#2C3E50" stroke-width="2" fill="none"/>
    `;
    
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        ${faceElements}
        ${styles[outfitData.id] || ''}
    </svg>`;
};

// Accessory SVG Generator
const generateAccessorySVG = (accessoryData) => {
    const isFemale = accessoryData.id.startsWith('female');
    
    const maleStyles = {
        male_accessory1: `<rect x="35" y="40" width="30" height="8" fill="none" stroke="${accessoryData.color}" stroke-width="2" rx="2"/>
                          <circle cx="40" cy="44" r="5" fill="none" stroke="${accessoryData.color}" stroke-width="2"/>
                          <circle cx="60" cy="44" r="5" fill="none" stroke="${accessoryData.color}" stroke-width="2"/>`,
        
        male_accessory2: `<rect x="35" y="40" width="30" height="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2" rx="2"/>
                          <circle cx="40" cy="44" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                          <circle cx="60" cy="44" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        male_accessory3: `<ellipse cx="50" cy="18" rx="28" ry="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                          <rect x="22" y="18" width="56" height="10" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                          <rect x="45" y="22" width="10" height="3" fill="#FFFFFF" opacity="0.5"/>`,
        
        male_accessory4: `<path d="M 15 40 Q 15 35 20 35 L 30 35 Q 30 40 30 45" stroke="${accessoryData.color}" stroke-width="3" fill="none"/>
                          <path d="M 70 40 Q 70 35 80 35 L 85 35 Q 85 40 85 45" stroke="${accessoryData.color}" stroke-width="3" fill="none"/>
                          <rect x="28" y="35" width="5" height="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="1"/>
                          <rect x="67" y="35" width="5" height="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="1"/>`,
        
        male_accessory5: `<rect x="15" y="90" width="12" height="4" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="1"/>
                          <circle cx="21" cy="92" r="3" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="1"/>`,
        
        male_accessory6: `<path d="M 40 56 L 45 60 L 55 60 L 60 56 L 55 52 L 45 52 Z" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                          <circle cx="50" cy="56" r="2" fill="#FFFFFF"/>`
    };
    
    const femaleStyles = {
        female_accessory1: `<rect x="35" y="40" width="30" height="8" fill="none" stroke="${accessoryData.color}" stroke-width="2" rx="2"/>
                            <circle cx="40" cy="44" r="5" fill="none" stroke="${accessoryData.color}" stroke-width="2"/>
                            <circle cx="60" cy="44" r="5" fill="none" stroke="${accessoryData.color}" stroke-width="2"/>`,
        
        female_accessory2: `<rect x="35" y="40" width="30" height="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2" rx="2"/>
                            <circle cx="40" cy="44" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <circle cx="60" cy="44" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>`,
        
        female_accessory3: `<rect x="30" y="25" width="40" height="8" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <circle cx="50" cy="29" r="5" fill="#FFFFFF" stroke="#2C3E50" stroke-width="1"/>`,
        
        female_accessory4: `<circle cx="22" cy="45" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <circle cx="78" cy="45" r="5" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <circle cx="23" cy="44" r="2" fill="#FFFFFF"/>
                            <circle cx="77" cy="44" r="2" fill="#FFFFFF"/>`,
        
        female_accessory5: `<circle cx="50" cy="58" r="6" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <path d="M 45 58 Q 50 50 55 58" stroke="${accessoryData.color}" stroke-width="2" fill="none"/>
                            <circle cx="50" cy="58" r="3" fill="#FFFFFF"/>`,
        
        female_accessory6: `<path d="M 35 15 Q 40 8 50 10 Q 60 8 65 15 L 60 20 Q 50 18 40 20 Z" fill="${accessoryData.color}" stroke="#2C3E50" stroke-width="2"/>
                            <circle cx="50" cy="14" r="3" fill="#FFFFFF" stroke="#2C3E50" stroke-width="1"/>`
    };
    
    const styles = isFemale ? femaleStyles : maleStyles;
    
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        ${styles[accessoryData.id] || ''}
    </svg>`;
};

// ==================== RENDER FUNCTIONS ====================
const renderCharacter = () => {
    const container = document.getElementById('characterContainer');
    container.innerHTML = '';
    
    // Background layer
    const bgData = avatarData.background.find(bg => bg.id === currentSelection.background);
    const bgLayer = document.createElement('div');
    bgLayer.className = 'character-layer background';
    bgLayer.style.background = bgData.gradient;
    container.appendChild(bgLayer);
    
    // Outfit layer (includes face)
    const outfitData = avatarData[currentGender].outfit.find(o => o.id === currentSelection.outfit);
    const outfitLayer = document.createElement('div');
    outfitLayer.className = 'character-layer';
    outfitLayer.innerHTML = generateOutfitSVG(outfitData);
    container.appendChild(outfitLayer);
    
    // Hair layer
    const hairData = avatarData[currentGender].hair.find(h => h.id === currentSelection.hair);
    const hairLayer = document.createElement('div');
    hairLayer.className = 'character-layer';
    hairLayer.innerHTML = generateHairSVG(hairData);
    container.appendChild(hairLayer);
    
    // Accessory layer
    const accessoryData = avatarData[currentGender].accessory.find(a => a.id === currentSelection.accessory);
    const accessoryLayer = document.createElement('div');
    accessoryLayer.className = 'character-layer';
    accessoryLayer.innerHTML = generateAccessorySVG(accessoryData);
    container.appendChild(accessoryLayer);
};

const renderOptions = () => {
    // Render Hair Options
    const hairContainer = document.getElementById('hairOptions');
    hairContainer.innerHTML = '';
    avatarData[currentGender].hair.forEach(hair => {
        const option = document.createElement('div');
        option.className = `option-item ${currentSelection.hair === hair.id ? 'selected' : ''}`;
        option.innerHTML = `<div class="option-preview">${generateHairSVG(hair)}</div>`;
        option.addEventListener('click', () => selectOption('hair', hair.id));
        hairContainer.appendChild(option);
    });
    
    // Render Outfit Options
    const outfitContainer = document.getElementById('outfitOptions');
    outfitContainer.innerHTML = '';
    avatarData[currentGender].outfit.forEach(outfit => {
        const option = document.createElement('div');
        option.className = `option-item ${currentSelection.outfit === outfit.id ? 'selected' : ''}`;
        option.innerHTML = `<div class="option-preview">${generateOutfitSVG(outfit)}</div>`;
        option.addEventListener('click', () => selectOption('outfit', outfit.id));
        outfitContainer.appendChild(option);
    });
    
    // Render Accessory Options
    const accessoryContainer = document.getElementById('accessoryOptions');
    accessoryContainer.innerHTML = '';
    avatarData[currentGender].accessory.forEach(accessory => {
        const option = document.createElement('div');
        option.className = `option-item ${currentSelection.accessory === accessory.id ? 'selected' : ''}`;
        option.innerHTML = `<div class="option-preview">${generateAccessorySVG(accessory)}</div>`;
        option.addEventListener('click', () => selectOption('accessory', accessory.id));
        accessoryContainer.appendChild(option);
    });
    
    // Render Background Options
    const backgroundContainer = document.getElementById('backgroundOptions');
    backgroundContainer.innerHTML = '';
    avatarData.background.forEach(bg => {
        const option = document.createElement('div');
        option.className = `option-item ${currentSelection.background === bg.id ? 'selected' : ''}`;
        option.style.background = bg.gradient;
        option.addEventListener('click', () => selectOption('background', bg.id));
        backgroundContainer.appendChild(option);
    });
};

// ==================== INTERACTION HANDLERS ====================
const selectOption = (category, optionId) => {
    currentSelection[category] = optionId;
    playSound(660, 80);
    renderCharacter();
    renderOptions();
};

const changeGender = (gender) => {
    if (currentGender === gender) return;
    
    currentGender = gender;
    
    // Update gender button states
    document.querySelectorAll('.gender-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-gender="${gender}"]`).classList.add('active');
    
    // Update selections to match new gender
    currentSelection.hair = avatarData[gender].hair[0].id;
    currentSelection.outfit = avatarData[gender].outfit[0].id;
    currentSelection.accessory = avatarData[gender].accessory[0].id;
    
    playSound(550, 100);
    renderCharacter();
    renderOptions();
};

const randomizeAvatar = () => {
    const genderData = avatarData[currentGender];
    currentSelection.hair = genderData.hair[Math.floor(Math.random() * genderData.hair.length)].id;
    currentSelection.outfit = genderData.outfit[Math.floor(Math.random() * genderData.outfit.length)].id;
    currentSelection.accessory = genderData.accessory[Math.floor(Math.random() * genderData.accessory.length)].id;
    currentSelection.background = avatarData.background[Math.floor(Math.random() * avatarData.background.length)].id;
    
    playSound(880, 100);
    renderCharacter();
    renderOptions();
};

const resetAvatar = () => {
    const genderData = avatarData[currentGender];
    currentSelection = {
        hair: genderData.hair[0].id,
        outfit: genderData.outfit[0].id,
        accessory: genderData.accessory[0].id,
        background: 'bg1'
    };
    
    playSound(440, 100);
    renderCharacter();
    renderOptions();
};

const downloadAvatar = () => {
    const canvas = document.getElementById('downloadCanvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    const bgData = avatarData.background.find(bg => bg.id === currentSelection.background);
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    // Parse gradient colors from CSS gradient
    const gradientMatch = bgData.gradient.match(/#[0-9A-Fa-f]{6}/g);
    if (gradientMatch && gradientMatch.length >= 2) {
        gradient.addColorStop(0, gradientMatch[0]);
        gradient.addColorStop(1, gradientMatch[1]);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Render all layers
    const genderData = avatarData[currentGender];
    
    const drawLayer = (svgString, callback) => {
        const img = new Image();
        const blob = new Blob([svgString], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        
        img.onload = () => {
            const size = 640; // 80% of 800
            const offset = 80; // 10% margin
            ctx.drawImage(img, offset, offset, size, size);
            URL.revokeObjectURL(url);
            callback();
        };
        
        img.src = url;
    };
    
    // Draw outfit (includes face)
    const outfitData = genderData.outfit.find(o => o.id === currentSelection.outfit);
    drawLayer(generateOutfitSVG(outfitData), () => {
        // Draw hair
        const hairData = genderData.hair.find(h => h.id === currentSelection.hair);
        drawLayer(generateHairSVG(hairData), () => {
            // Draw accessory
            const accessoryData = genderData.accessory.find(a => a.id === currentSelection.accessory);
            drawLayer(generateAccessorySVG(accessoryData), () => {
                // All layers drawn, now download
                canvas.toBlob((blob) => {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `avatar-${currentGender}-${Date.now()}.png`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    
                    playSound(1000, 150);
                });
            });
        });
    });
};

// ==================== THEME & SOUND TOGGLES ====================
const toggleTheme = () => {
    isDarkTheme = !isDarkTheme;
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
    playSound(550, 80);
};

const toggleSound = () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        playSound(800, 100);
    }
};

// ==================== EVENT LISTENERS ====================
document.getElementById('maleBtn').addEventListener('click', () => changeGender('male'));
document.getElementById('femaleBtn').addEventListener('click', () => changeGender('female'));
document.getElementById('randomizeBtn').addEventListener('click', randomizeAvatar);
document.getElementById('resetBtn').addEventListener('click', resetAvatar);
document.getElementById('downloadBtn').addEventListener('click', downloadAvatar);
document.getElementById('themeToggle').addEventListener('change', toggleTheme);
document.getElementById('soundToggle').addEventListener('change', toggleSound);

// ==================== INITIALIZATION ====================
const init = () => {
    renderCharacter();
    renderOptions();
};

// Start the application
init();
