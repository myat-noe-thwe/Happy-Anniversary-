const TARGET_PASSCODE = "01122025"; // Anniversary Passcode 

const audio = document.getElementById('myAudio');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const musicStatus = document.getElementById('musicStatus');
const vinylRecord = document.getElementById('vinylRecord');
const tonearm = document.getElementById('tonearm');
const musicNotesContainer = document.getElementById('musicNotes');

const displayText = document.getElementById('displayText');
const displayScreen = document.getElementById('displayScreen');
const keypadGrid = document.querySelector('.keypad-grid');

let inputPin = "";
let noteInterval = null;

function toggleMusic() {
    if (audio.paused) {
        audio.play().then(() => {
            updateUIPlaying(true);
        }).catch(err => {
            console.log("Audio Playback error:", err);
        });
    } else {
        audio.pause();
        updateUIPlaying(false);
    }
}

function updateUIPlaying(isPlaying) {
    if (isPlaying) {
        playIcon.textContent = "❚❚";
        vinylRecord.classList.add('playing');
        tonearm.classList.add('playing');
        musicStatus.textContent = "Playing music... 🎵";
        
        if (!noteInterval) {
            noteInterval = setInterval(createMusicNoteAnimation, 500);
        }
    } else {
        playIcon.textContent = "▶";
        vinylRecord.classList.remove('playing');
        tonearm.classList.remove('playing');
        musicStatus.textContent = "Click Play to start music 🎵";
        
        if (noteInterval) {
            clearInterval(noteInterval);
            noteInterval = null;
        }
    }
}

if (playBtn) {
    playBtn.addEventListener('click', toggleMusic);
}

function createMusicNoteAnimation() {
    const notesList = ['🎵', '🎶', '✨', '⭐'];
    const noteEl = document.createElement('div');
    noteEl.className = 'note animate';
    noteEl.textContent = notesList[Math.floor(Math.random() * notesList.length)];
    
    noteEl.style.left = (40 + Math.random() * 20) + '%';
    noteEl.style.top = '50%';

    if (musicNotesContainer) {
        musicNotesContainer.appendChild(noteEl);
    }

    setTimeout(() => {
        noteEl.remove();
    }, 2000);
}

const lyricsData = [
    { time: 0, text: "🎵" },
    { time: 10, text: "They say..." },
    { time: 14, text: "That you know when you know..." }, 
    { time: 17.5, text: "So, let's face it" },             
    { time: 21, text: "You had me at Hello" },   
    { time: 25, text: "Hesitation never helps" },
    { time: 28, text: "How could this be" },
    { time: 30, text: "anything, anything else?"},
    { time: 33, text: "When..."},
    { time: 34.5, text: "All I dream of is your eyes"},
    { time: 38, text: "All I long for is your touch"},
    { time: 41.5, text: "And, darling, something tells me"},
    { time: 45, text: "it's enough, mm-mm-mm-mm"},
    { time: 48, text: "You can say that I'm a fool"},
    { time: 51.5, text: "And I don't know very much"},
    { time: 55, text: "But I think they call this love..."},
    { time: 60, text: "🎵" },
    { time: 65, text: "One smile, one kiss, two lonely hearts"},
    { time: 69, text: "is all that it need"},
    { time: 71.5, text: "Now, baby, you're on my mind"},
    { time: 75.5, text: "every night, every day"},
    { time: 80, text: "Good vibrations getting loud"},
    { time: 83, text: "How could this be"},
    { time: 84.5, text: "anything, anything else?"},
    { time: 87.5, text: "When..."},
    { time: 90, text: "All I dream of is your eyes"},
    { time: 93, text: "All I long for is your touch"},
    { time: 96.5, text: "And, darling, something tells me"},
    { time: 99.5, text: "that's enough, mm-mm-mm-mm"},
    { time: 103, text: "You can say that I'm a fool"},
    { time: 106.5, text: "And I don't know very much"},
    { time: 110, text: "But I think they call this love..."},
    { time: 117, text: "Oh, I think they call this love"},
    { time: 122, text: "🎵"},
    { time: 135, text: "What could this be"},
    { time: 137.5, text: "Between you and me? Oh, oh"},
    { time: 143, text: "All I dream of is your eyes"},
    { time: 148, text: "All I long for is your touch"},
    { time: 151, text: "And, darling, something tells me, tells me"},
    { time: 155, text: "it's enough ~~~~~~~~"},
    { time: 158, text: "You can say that I'm a fool"},
    { time: 161, text: "And I don't know very much"},
    { time: 165, text: "But I think they call..."},
    { time: 168, text: "Oh, I think they call..."},
    { time: 171.5, text: "Oh, I think they call..."},
    { time: 178, text: "This love..."},
    { time: 185.5, text: "This... Love..."},
    { time: 190, text: "Happy Anniversary Koko"}
];

const lyricTextEl = document.getElementById('lyricText');
let lastDisplayedText = "";

if (audio) {
    audio.addEventListener('timeupdate', () => {
        const currentTime = audio.currentTime;
        let currentLyric = lyricsData[0].text;
        for (let i = 0; i < lyricsData.length; i++) {
            if (currentTime >= lyricsData[i].time) {
                currentLyric = lyricsData[i].text;
            }
        }
        
        if (lyricTextEl && lastDisplayedText !== currentLyric) {
            lastDisplayedText = currentLyric;
            lyricTextEl.textContent = currentLyric;
            lyricTextEl.classList.remove('lyric-animate');
            void lyricTextEl.offsetWidth;
            lyricTextEl.classList.add('lyric-animate');
        }
    });
}

function updateDisplay() {
    if (!displayText) return;
    if (inputPin.length === 0) {
        displayText.innerHTML = `<span class="display-placeholder">DDMMYYYY (e.g. 12042023)</span>`;
    } else {
        displayText.textContent = inputPin;
    }
}

function handleKeyPress(key) {
    if (key === 'clear') {
        inputPin = inputPin.slice(0, -1);
    } else if (key === 'enter') {
        verifyPin();
        return;
    } else if (inputPin.length < 8) {
        inputPin += key;
    }
    updateDisplay();
}

if (keypadGrid) {
    keypadGrid.addEventListener('click', (e) => {
        const button = e.target.closest('.key-btn');
        if (!button) return;
        const keyValue = button.getAttribute('data-key');
        if (keyValue) {
            handleKeyPress(keyValue);
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        handleKeyPress(e.key);
    } else if (e.key === 'Backspace') {
        handleKeyPress('clear');
    } else if (e.key === 'Enter') {
        handleKeyPress('enter');
    }
});

const errorModalOverlay = document.getElementById('errorModalOverlay');
const closeErrorModalBtn = document.getElementById('closeErrorModalBtn');

function verifyPin() {
    if (inputPin.length === 0) return;

    if (inputPin === TARGET_PASSCODE) { 
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 120,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#12264B', '#1c386e', '#537ec5']
            });
        }
        setTimeout(() => {
            window.location.href = "Page.html";
        }, 800);
    } else {
        if (displayScreen) {
            displayScreen.classList.add('shake');
        }
        setTimeout(() => {
            if (displayScreen) {
                displayScreen.classList.remove('shake');
            }
            if (errorModalOverlay) {
                errorModalOverlay.classList.add('active');
            }
        }, 400);
    }
}

if (closeErrorModalBtn) {
    closeErrorModalBtn.addEventListener('click', () => {
        errorModalOverlay.classList.remove('active');
        window.location.href = "https://www.google.com";
    });
}

/* --------- Envelope ---------- */ 
$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  envelope.click(function () {
    open();
  });
  btn_open.click(function () {
    open();
  });
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  function close() {
    envelope.addClass("close").removeClass("open");
  }
});
