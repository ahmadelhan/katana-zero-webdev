const tracks = [
    { id: 1, title: "Katana ZERO (OST-version)", file: "downloads/audio/katanazero-ost.mp3" },
    { id: 2, title: "Sneaky Driver", file: "downloads/audio/sneaky-driver.mp3" },
    { id: 3, title: "Disturbed Lines", file: "audio/03-disturbed.mp3" },
    { id: 4, title: "You Will Never Know", file: "downloads/audio/ywnk.mp3" },
    { id: 5, title: "Third District", file: "audio/05-third-district.mp3" },
    { id: 6, title: "Meat Grinder", file: "audio/06-meat-grinder.mp3" },
    { id: 7, title: "All For Now", file: "audio/07-all-for-now.mp3" },
    { id: 8, title: "Overdose", file: "audio/08-overdose.mp3" },
    { id: 9, title: "Driving Force: Neon Fog", file: "audio/09-driving-force-neon-fog.mp3" },
    { id: 10, title: "Chinatown", file: "audio/10-chinatown.mp3" },
    { id: 11, title: "Breath of a Serpent", file: "audio/11-breath-of-a-serpent.mp3" },
    { id: 12, title: "Delusive Bunker", file: "audio/12-delusive-bunker.mp3" },
    { id: 13, title: "Full Confession", file: "audio/13-full-confession.mp3" },
    { id: 14, title: "Rain on Brick", file: "audio/14-rain-on-brick.mp3" },
    { id: 15, title: "Silhouette", file: "audio/15-silhouette.mp3" },
    { id: 16, title: "The Sandman 1", file: "audio/16-the-sandman-1.mp3" },
    { id: 17, title: "Nocturne", file: "audio/17-nocturne.mp3" },
    { id: 18, title: "Volition", file: "audio/18-volition.mp3" },
    { id: 19, title: "Coming Down", file: "audio/19-coming-down.mp3" },
    { id: 20, title: "A Fine Red Mist", file: "audio/20-a-fine-red-mist.mp3" },
    { id: 21, title: "Panoramic Feelings", file: "audio/21-panoramic-feelings.mp3" },
    { id: 22, title: "Psychotherapy", file: "audio/22-psychotherapy.mp3" },
    { id: 23, title: "Prison Air 1", file: "audio/23-prison-air-1.mp3" },
    { id: 24, title: "Prison Air 2", file: "audio/24-prison-air-2.mp3" },
    { id: 25, title: "Hit The Floor", file: "audio/25-hit-the-floor.mp3" },
    { id: 26, title: "Kill Your TV", file: "audio/26-kill-your-tv.mp3" },
    { id: 27, title: "Tied Up The Moment", file: "audio/27-tied-up-the-moment.mp3" },
    { id: 28, title: "A Tense Moment", file: "audio/28-a-tense-moment.mp3" },
    { id: 29, title: "Snow", file: "audio/29-snow.mp3" },
    { id: 30, title: "End Of The Road", file: "audio/30-end-of-the-road.mp3" },
    { id: 31, title: "Come and See", file: "audio/31-come-and-see.mp3" },
    { id: 32, title: "The Sandman 2", file: "audio/32-the-sandman-2.mp3" },
    { id: 33, title: "Blue Room (KZ-version)", file: "audio/33-blue-room.mp3" },
    { id: 34, title: "At Home", file: "audio/34-at-home.mp3" },
    { id: 35, title: "V Limo (New Donk Shitty)", file: "audio/35-v-limo.mp3" },
    { id: 36, title: "Worst Neighbors Ever", file: "audio/36-worst-neighbors-ever.mp3" },
    { id: 37, title: "Boss Boss Boss", file: "audio/37-boss-boss-boss.mp3" },
    { id: 38, title: "The Sandman 1 (Casio Whistle Ringtone)", file: "audio/38-the-sandman-1-ringtone.mp3" }
];

let currentTrackIndex = 0;
let isPlaying = false;
let isShuffled = false;

const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const playerStatus = document.getElementById('playerStatus');
const nowPlayingTrack = document.getElementById('nowPlayingTrack');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const tracklist = document.getElementById('tracklist');
const visualizer = document.getElementById('visualizer');

// Initialize tracklist
function initTracklist() {
    tracks.forEach((track, index) => {
        const trackEl = document.createElement('div');
        trackEl.className = 'track-item';
        trackEl.dataset.index = index;
        trackEl.innerHTML = `
                    <span class="track-number">${String(track.id).padStart(2, '0')}</span>
                    <span class="track-title">${track.title}</span>
                    <span class="track-status">○</span>
                `;
        trackEl.addEventListener('click', () => playTrack(index));
        tracklist.appendChild(trackEl);
    });
}

// Play specific track
function playTrack(index) {
    currentTrackIndex = index;
    const track = tracks[currentTrackIndex];

    audioPlayer.src = track.file;
    audioPlayer.play();
    isPlaying = true;

    updateUI();
    updateTracklist();
}

// Play/Pause toggle
playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
        playPauseBtn.textContent = '> PLAY';
        playerStatus.textContent = 'PAUSED';
    } else {
        if (audioPlayer.src) {
            audioPlayer.play();
        } else {
            playTrack(0);
        }
        isPlaying = true;
        playPauseBtn.textContent = '> PAUSE';
        playerStatus.textContent = 'PLAYING';
    }
});

// Previous track
prevBtn.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    playTrack(currentTrackIndex);
});

// Next track
nextBtn.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    playTrack(currentTrackIndex);
});

// Shuffle toggle
shuffleBtn.addEventListener('click', () => {
    isShuffled = !isShuffled;
    shuffleBtn.textContent = isShuffled ? '> SHUFFLE: ON' : '> SHUFFLE: OFF';
});

// Auto-advance to next track
audioPlayer.addEventListener('ended', () => {
    if (isShuffled) {
        currentTrackIndex = Math.floor(Math.random() * tracks.length);
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    }
    playTrack(currentTrackIndex);
});

// Update time display
audioPlayer.addEventListener('timeupdate', () => {
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
});

audioPlayer.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audioPlayer.duration);
});

// Format time helper
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Update UI
function updateUI() {
    const track = tracks[currentTrackIndex];
    nowPlayingTrack.textContent = track.title;
    playerStatus.textContent = isPlaying ? 'PLAYING' : 'PAUSED';
    playPauseBtn.textContent = isPlaying ? '> PAUSE' : '> PLAY';
}

// Update tracklist highlighting
function updateTracklist() {
    document.querySelectorAll('.track-item').forEach((item, index) => {
        const status = item.querySelector('.track-status');
        if (index === currentTrackIndex && isPlaying) {
            item.classList.add('active');
            status.textContent = '►';
        } else {
            item.classList.remove('active');
            status.textContent = '○';
        }
    });
}

// ASCII Visualizer animation
function animateVisualizer() {
    const bars = visualizer.querySelectorAll('.bar');
    bars.forEach(bar => {
        if (isPlaying) {
            const height = Math.random() * 100;
            bar.style.height = `${height}%`;
        } else {
            bar.style.height = '10%';
        }
    });
}

setInterval(animateVisualizer, 100);

// Initialize
initTracklist();