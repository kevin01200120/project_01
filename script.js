// Get elements
const hammerImageInput = document.getElementById('hammerImage');
const targetImageInput = document.getElementById('targetImage');
const hammerPreview = document.getElementById('hammerPreview');
const targetPreview = document.getElementById('targetPreview');
const hammerSvg = document.getElementById('hammer');
const hammerImg = document.getElementById('hammer-img');
const targetImg = document.getElementById('target');
const bonkButton = document.getElementById('bonkButton');
const bonkEffect = document.getElementById('bonkEffect');
const scoreDisplay = document.getElementById('scoreDisplay');

// Score tracking
let score = 0;

// Love messages for every 5 points
const loveMessages = [
    "你笑起來像整片星空",
    "我的心跳只為你加速",
    "遇見你才懂何謂心動",
    "你是我最想回的家",
    "看你一眼就移不開了",
    "你比夢裡的還要美",
    "想牽你的手走很遠",
    "你讓平凡變得閃閃發光",
    "每天最期待看到你",
    "你是我藏不住的歡喜"
];

// Function to show floating message
function showFloatingMessage() {
    const container = document.getElementById('floatingMessagesContainer');
    const message = document.createElement('div');
    message.className = 'floating-message';
    message.textContent = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    
    container.appendChild(message);
    
    // Remove the message after animation completes
    setTimeout(() => {
        message.remove();
    }, 4000);
}

// Create audio element for bonk sound
const bonkAudio = new Audio('Bonk - Sound Effect (HD).mp3');
bonkAudio.volume = 0.8;

// Bonk sound effect function
function playBonkSound() {
    // Reset audio to start from beginning
    bonkAudio.currentTime = 0;
    bonkAudio.play().catch(err => console.log('Audio play error:', err));
}

// Handle hammer image upload
hammerImageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            hammerImg.src = event.target.result;
            hammerPreview.innerHTML = `<img src="${event.target.result}" alt="preview">`;
            // Hide arrow indicator when image is uploaded
            const hammerArrow = document.querySelector('label[for="hammerImage"] .arrow-pending');
            if (hammerArrow) {
                hammerArrow.style.display = 'none';
            }
            checkBothImagesLoaded();
        };
        reader.readAsDataURL(file);
    }
});

// Handle target image upload
targetImageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            targetImg.src = event.target.result;
            targetPreview.innerHTML = `<img src="${event.target.result}" alt="preview">`;
            // Hide arrow indicator when image is uploaded
            const targetArrow = document.querySelector('label[for="targetImage"] .arrow-pending');
            if (targetArrow) {
                targetArrow.style.display = 'none';
            }
            checkBothImagesLoaded();
        };
        reader.readAsDataURL(file);
    }
});

// Check if both images are loaded
function checkBothImagesLoaded() {
    if (hammerImg.src && targetImg.src) {
        bonkButton.disabled = false;
    } else {
        bonkButton.disabled = true;
    }
}

// Bonk button click handler
bonkButton.addEventListener('click', () => {
    // Swing hammer (both SVG and image)
    hammerSvg.classList.remove('swing');
    hammerImg.classList.remove('swing');
    
    // Force reflow to restart animation
    void hammerSvg.offsetWidth;
    void hammerImg.offsetWidth;
    
    // Add swing class
    setTimeout(() => {
        hammerSvg.classList.add('swing');
        hammerImg.classList.add('swing');
    }, 10);
    
    // Shake target (delayed to match hammer impact)
    targetImg.classList.remove('hit');
    void targetImg.offsetWidth; // Trigger reflow
    
    setTimeout(() => {
        targetImg.classList.add('hit');
    }, 300);
    
    // Show bonk effect
    bonkEffect.classList.remove('show');
    void bonkEffect.offsetWidth; // Trigger reflow
    
    setTimeout(() => {
        bonkEffect.classList.add('show');
    }, 10);
    
    // Play bonk sound
    playBonkSound();
    
    // Optional: Play a second hit sound for more impact
    setTimeout(() => {
        playBonkSound();
    }, 100);
    
    // Increase score
    score++;
    scoreDisplay.textContent = score;
    
    // Show floating message every 5 points
    if (score % 5 === 0) {
        showFloatingMessage();
    }
});

// Initial button state
bonkButton.disabled = true;
