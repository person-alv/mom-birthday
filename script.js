/**
 * MUM'S BIRTHDAY CARD — SCRIPT.JS
 * Handling: Book logic, Music Player, Voice Notes, and Scroll Animations
 */

/* =============================================================================
   1. CONFIGURATION
   ============================================================================= */

 const bookPages = [                                                                                                                                        
    { src: "assets/images/photo-01.jpeg", caption: "Photo 01: Empowered Mother, Who always has everything figured out and always Happy", orientation:"landscape" },                                                                                                                                               
    { src: "assets/images/photo-02.jpeg", caption: "Photo 02: I'm the happiest to have you around, coz genuinely who wouldn't if they had a mom like you",orientation: "landscape" },                                                                                                                                  
    { src: "assets/images/photo-03.jpeg", caption: "Photo 03: A lover of keeping memories and alway wanting us to be in them to be cherished forever",orientation: "landscape" },                                                                                                                                  
    { src: "assets/images/photo-04.jpeg", caption: "Photo 04: Proud and achieved leader even in the heat of things", orientation: "landscape" },
    { src: "assets/images/photo-05.jpeg", caption: "Photo 05: Glasses, but have great vision", orientation: "landscape" },                                 
    { src: "assets/images/photo-06.jpeg", caption: "Photo 06: Always taking care of us no matter what", orientation: "landscape" },                        
    { src: "assets/images/photo-07.jpeg", caption: "Photo 07: It speaks for itself", orientation: "landscape" },                                           
 ];                                                                                                                                                         
                                                                                                                                                          
 const voiceNotes = [                                                                                                                                       
    { src: "assets/music/grace.ogg", name: "Grace" },                                                                                                     
    { src: "assets/music/neema.ogg", name: "Neema" },                                                                                                      
    { src: "assets/music/bramwel.ogg", name: "Bramwell" },  
    { src: "assets/music/patience.ogg", name: "Patience" },                                                                                               
 ];

const musicConfig = {
    src: "assets/music/background.mp3",
    title: "Happy Birthday — Sweet Ambient Track",
    volume: 0.3
};

/* =============================================================================
   2. INITIALIZATION & STATE
   ============================================================================= */

let bgMusic = null;
let activeVoiceNote = null;
let currentBookPage = 0;
let isMusicPlaying = false;
let hasInteractionStarted = false;

// DOM Elements
const musicToggleBtn = document.getElementById('music-toggle');
const musicToggleIcon = musicToggleBtn.querySelector('.toggle-icon');
const trackTitle = document.getElementById('track-title');
const musicNudge = document.getElementById('music-nudge');
const voiceGrid = document.getElementById('voice-grid');
const bookContainer = document.getElementById('book');
const bookProgress = document.getElementById('book-progress');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

document.addEventListener('DOMContentLoaded', () => {
    initVoiceNotes();
    initPhotoBook();
    initScrollAnimations();
    initDate();
    
    // One-time interaction listener for background music
    document.addEventListener('click', startExperience, { once: true });
    document.addEventListener('touchstart', startExperience, { once: true });
    document.addEventListener('keydown', startExperience, { once: true });
});

function initDate() {
    const dateEl = document.getElementById('current-date');
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    dateEl.textContent = new Date().toLocaleDateString('en-GB', options);
}

/* =============================================================================
   3. BACKGROUND MUSIC LOGIC
   ============================================================================= */

function startExperience() {
    if (hasInteractionStarted) return;
    hasInteractionStarted = true;

    // Remove nudge
    if (musicNudge) {
        musicNudge.style.opacity = '0';
        setTimeout(() => musicNudge.remove(), 500);
    }

    // Initialize Background Music
    bgMusic = new Audio(musicConfig.src);
    bgMusic.loop = true;
    bgMusic.volume = musicConfig.volume;
    
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        updateMusicUI();
    }).catch(err => console.log("Autoplay blocked or file missing:", err));

    trackTitle.textContent = musicConfig.title;
    
    // Start closing hearts observer
    initHeartsObserver();
}

function updateMusicUI() {
    musicToggleIcon.textContent = isMusicPlaying ? '⏸' : '▶';
    const pill = document.querySelector('.music-pill');
    if (isMusicPlaying) {
        pill.classList.add('playing');
    } else {
        pill.classList.remove('playing');
    }
}

musicToggleBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (isMusicPlaying) {
        bgMusic.pause();
    } else {
        bgMusic.play();
    }
    isMusicPlaying = !isMusicPlaying;
    updateMusicUI();
});

/* =============================================================================
   4. VOICE NOTES LOGIC
   ============================================================================= */

function initVoiceNotes() {
    voiceGrid.innerHTML = '';
    voiceNotes.forEach((note, index) => {
        const card = document.createElement('div');
        card.className = 'voice-card anim-hidden';
        card.dataset.anim = 'stagger';
        card.style.transitionDelay = `${index * 0.15}s`;
        
        const audio = new Audio(note.src);
        audio.preload = "metadata";
//      // 1. Create the Audio Context and Gain Node
//     const audioContext = new (window.AudioContext || window.webkitAudioContext)();
//      const source = audioContext.createMediaElementSource(audio);
//     const gainNode = audioContext.createGain();
//     // 2. Set the "boost" level (1.5 = 150%, 2.0 = 200%, etc.)
//         gainNode.gain.value = 1.5;

//     // 3. Connect the audio to the gain, then to the speakers
//     source.connect(gainNode);
//     gainNode.connect(audioContext.destination);

//     // 4. Ensure context starts on user interaction
//     playBtn.addEventListener('click', () => {
//     if (audioContext.state === 'suspended') {
//         audioContext.resume();
//      }
//    });

        card.innerHTML = `
            <div class="voice-card-left">
                <span class="voice-msg-label">has a message for you 💜</span>
                <span class="friend-name">${note.name}</span>
                <span class="voice-duration">0:00</span>
            </div>
            <div class="voice-card-right">
                <div class="ripple"></div>
                <div class="ripple"></div>
                <div class="ripple"></div>
                <button class="play-btn" aria-label="Play message from ${note.name}">▶</button>
            </div>
        `;

        const playBtn = card.querySelector('.play-btn');
        const durationEl = card.querySelector('.voice-duration');

        audio.addEventListener('loadedmetadata', () => {
            const mins = Math.floor(audio.duration / 60);
            const secs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
            durationEl.textContent = `${mins}:${secs}`;
        });

        playBtn.addEventListener('click', () => {
            toggleVoiceNote(audio, card, playBtn);
        });

        audio.addEventListener('ended', () => {
            card.classList.remove('playing');
            playBtn.textContent = '▶';
            duckMusic(false);
            activeVoiceNote = null;
        });

        voiceGrid.appendChild(card);
    });
}

function toggleVoiceNote(audio, card, btn) {
    if (activeVoiceNote && activeVoiceNote.audio !== audio) {
        // Pause current
        activeVoiceNote.audio.pause();
        activeVoiceNote.card.classList.remove('playing');
        activeVoiceNote.btn.textContent = '▶';
    }

    if (audio.paused) {
        audio.play();
        card.classList.add('playing');
        btn.textContent = '⏸';
        const duckLevel = audio.src.includes('patience') ? 0.003 : 0.08;
        duckMusic(true, duckLevel);
        activeVoiceNote = { audio, card, btn };
    } else {
        audio.pause();
        card.classList.remove('playing');
        btn.textContent = '▶';
        duckMusic(false);
        activeVoiceNote = null;
    }
}

// Audio Ducking Logic
let duckInterval = null;
function duckMusic(shouldDuck, vol = 0.06) {
    if (!bgMusic) return;
    clearInterval(duckInterval);
    
    const targetVolume = shouldDuck ? vol  : musicConfig.volume;
    const step = shouldDuck ? -0.01 : 0.01;

    duckInterval = setInterval(() => {
        let newVol = bgMusic.volume + step;
        if ((shouldDuck && newVol <= targetVolume) || (!shouldDuck && newVol >= targetVolume)) {
            bgMusic.volume = targetVolume;
            clearInterval(duckInterval);
        } else {
            bgMusic.volume = newVol;
        }
    }, 20);
}

/* =============================================================================
   5. PHOTO BOOK LOGIC
   ============================================================================= */

function initPhotoBook() {
    bookContainer.innerHTML = '';
    bookPages.forEach((page, index) => {
        const pageEl = document.createElement('div');
        pageEl.className = 'page';
        
        // Front: Photo + Caption
        // Back: Same Photo + Caption (visible on the left after turn)
        pageEl.innerHTML = `
            <div class="page-face page-front">
                <img src="${page.src}" alt="Memory ${index + 1}" class="book-photo">
                <div class="photo-caption">${page.caption}</div>
            </div>
            <div class="page-face page-back">
                <img src="${page.src}" alt="Memory ${index + 1}" class="book-photo">
                <div class="photo-caption">${page.caption}</div>
            </div>
        `;
        bookContainer.appendChild(pageEl);
        
        // Dot progress
        const dot = document.createElement('span');
        dot.className = index === 0 ? 'dot active' : 'dot';
        bookProgress.appendChild(dot);
    });

    updateBookNav();
}

function updateBookNav() {
    const pages = document.querySelectorAll('.page');
    const dots = document.querySelectorAll('.dot');
    const total = pages.length;
    
    pages.forEach((page, index) => {
        if (index < currentBookPage) {
            page.classList.add('flipped');
            page.style.zIndex = 10 + index;
        } else {
            page.classList.remove('flipped');
            page.style.zIndex = 10 + (total - index);
        }
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentBookPage);
    });

    prevBtn.style.visibility = currentBookPage === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = currentBookPage === total - 1 ? 'FINISH' : 'NEXT →';
}

nextBtn.addEventListener('click', () => {
    const total = document.querySelectorAll('.page').length;
    if (currentBookPage < total - 1) {
        currentBookPage++;
        updateBookNav();
    } else {
        document.getElementById('voice-notes').scrollIntoView({ behavior: 'smooth' });
    }
});

prevBtn.addEventListener('click', () => {
    if (currentBookPage > 0) {
        currentBookPage--;
        updateBookNav();
    }
});

/* =============================================================================
   6. SCROLL ANIMATIONS (IntersectionObserver)
   ============================================================================= */

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.25
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('anim-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.anim-hidden').forEach(el => observer.observe(el));
}

/* =============================================================================
   7. DECORATIVE EFFECTS (Hearts & Confetti)
   ============================================================================= */

function initHeartsObserver() {
    const closingSection = document.getElementById('closing');
    const heartsContainer = document.getElementById('floating-hearts');
    
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            startFloatingHearts(heartsContainer);
        }
    }, { threshold: 0.1 });

    observer.observe(closingSection);
}

function startFloatingHearts(container) {
    if (container.children.length > 0) return; // Only start once

    const heartEmojis = ['❤️', '🧡', '💛', '💚', '💙', '💜', '💖'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }, 400);
}
