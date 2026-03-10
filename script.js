const jesusSprite = document.getElementById('jesus-sprite');
const verseCard = document.getElementById('verse-card');
const verseText = document.getElementById('verse-text');
const verseRef = document.getElementById('verse-ref');
const shareBtn = document.getElementById('share-btn');
const toastLayer = document.getElementById('toast');
const chimeSound = document.getElementById('chime-sound');

let bibleVerses = [];
let lastVerseIndex = -1;

// Load verses from JSON
async function loadVerses() {
    try {
        const response = await fetch('bible-verses.json');
        if (!response.ok) {
            throw new Error('Failed to load verses');
        }
        bibleVerses = await response.json();
    } catch (e) {
        console.error("Error loading Bible verses:", e);
        // Fallback verse if loading fails
        bibleVerses = [
            {
                "book": "Matthew",
                "chapter": 11,
                "verse": 28,
                "text": "Come to me, all who labor and are heavy laden, and I will give you rest."
            }
        ];
    }
}

function getRandomVerse() {
    if (bibleVerses.length === 0) return null;
    
    let newIndex;
    if (bibleVerses.length === 1) {
        newIndex = 0;
    } else {
        // Ensure we don't pick the immediate previous verse
        do {
            newIndex = Math.floor(Math.random() * bibleVerses.length);
        } while (newIndex === lastVerseIndex);
    }
    
    lastVerseIndex = newIndex;
    return bibleVerses[newIndex];
}

function showRandomVerse() {
    const verse = getRandomVerse();
    if (!verse) return;

    // Remove visibility to restart animation
    verseCard.classList.remove('visible');
    
    // Quick timeout to allow DOM transition to reset
    setTimeout(() => {
        verseText.textContent = `"${verse.text}"`;
        // Format append (ESV-CE)
        verseRef.textContent = `— ${verse.book} ${verse.chapter}:${verse.verse} (ESV-CE)`;
        
        verseCard.classList.remove('hidden');
        // Trigger reflow
        void verseCard.offsetWidth;
        verseCard.classList.add('visible');
    }, 50);
}

function playLightChime() {
    // Play soft chime sound
    chimeSound.currentTime = 0; // reset to start
    chimeSound.play().catch(e => console.log("Audio play prevented by browser:", e));
}

function animateCharacter() {
    jesusSprite.classList.add('clicked-anim');
    setTimeout(() => {
        jesusSprite.classList.remove('clicked-anim');
    }, 500); // matches CSS animation duration
}

// Interaction Event listener
jesusSprite.addEventListener('click', () => {
    animateCharacter();
    showRandomVerse();
    playLightChime();
});

// Share functionality
shareBtn.addEventListener('click', () => {
    const textToShare = `${verseText.textContent} \n${verseRef.textContent}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(textToShare).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy textual verse: ', err);
    });
});

function showToast() {
    toastLayer.classList.remove('hidden');
    // trigger layout
    void toastLayer.offsetWidth;
    toastLayer.classList.add('show');
    
    setTimeout(() => {
        toastLayer.classList.remove('show');
        setTimeout(() => toastLayer.classList.add('hidden'), 300);
    }, 2000);
}

// Init
window.addEventListener('DOMContentLoaded', () => {
    loadVerses();
});
