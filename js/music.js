// music.js - музыкальный плеер и функционал для music.html

class MusicPlayer {
    constructor() {
        this.audio = new Audio();
        this.isPlaying = false;
        this.currentTrackId = null;
        this.currentTrackIndex = 0;
        this.tracks = [];
        this.volume = 0.8;
        this.updateInterval = null;
        
        this.audio.volume = this.volume;
    }
    
    loadTracks() {
        const trackElements = document.querySelectorAll('.track-item');
        this.tracks = Array.from(trackElements).map((el, index) => ({
            id: el.dataset.trackId,
            title: el.querySelector('.track-title').textContent,
            artist: el.querySelector('.track-artist').textContent.split(' • ')[0],
            audioUrl: el.dataset.audio,
            duration: el.querySelector('.track-duration').textContent,
            element: el,
            index: index
        }));
    }
    
    playTrack(trackId) {
        const track = this.tracks.find(t => t.id === trackId);
        if (!track) return;
        
        this.currentTrackId = trackId;
        this.currentTrackIndex = track.index;
        
        document.querySelectorAll('.track-item').forEach(el => {
            el.classList.remove('playing');
        });
        track.element.classList.add('playing');
        
        document.getElementById('currentTrack').textContent = track.title;
        document.getElementById('currentArtist').textContent = track.artist;
        
        this.audio.src = track.audioUrl;
        this.audio.load();
        this.play();
        
        const btn = track.element.querySelector('.track-btn i');
        btn.className = 'fas fa-pause';
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        if (!this.audio.src) {
            if (this.tracks.length > 0) {
                this.playTrack(this.tracks[0].id);
            }
            return;
        }
        
        this.audio.play();
        this.isPlaying = true;
        document.getElementById('playBtn').querySelector('i').className = 'fas fa-pause';
        this.startProgressUpdate();
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        document.getElementById('playBtn').querySelector('i').className = 'fas fa-play';
        this.stopProgressUpdate();
        
        if (this.currentTrackId) {
            const track = this.tracks.find(t => t.id === this.currentTrackId);
            if (track) {
                const btn = track.element.querySelector('.track-btn i');
                btn.className = 'fas fa-play';
            }
        }
    }
    
    nextTrack() {
        if (this.tracks.length === 0) return;
        
        let nextIndex = this.currentTrackIndex + 1;
        if (nextIndex >= this.tracks.length) nextIndex = 0;
        this.playTrack(this.tracks[nextIndex].id);
    }
    
    prevTrack() {
        if (this.tracks.length === 0) return;
        
        let prevIndex = this.currentTrackIndex - 1;
        if (prevIndex < 0) prevIndex = this.tracks.length - 1;
        this.playTrack(this.tracks[prevIndex].id);
    }
    
    startProgressUpdate() {
        this.stopProgressUpdate();
        this.updateInterval = setInterval(() => this.updateProgress(), 1000);
    }
    
    stopProgressUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }
    
    updateProgress() {
        if (!this.audio.duration) return;
        
        const currentTime = this.audio.currentTime;
        const duration = this.audio.duration;
        const progressPercent = (currentTime / duration) * 100;
        
        document.getElementById('progressFill').style.width = `${progressPercent}%`;
        document.getElementById('currentTime').textContent = this.formatTime(currentTime);
        document.getElementById('totalTime').textContent = this.formatTime(duration);
        
        if (currentTime >= duration - 1) {
            this.nextTrack();
        }
    }
    
    seek(e) {
        if (!this.audio.duration) return;
        
        const progressBar = document.getElementById('progressBar');
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        
        this.audio.currentTime = percent * this.audio.duration;
        this.updateProgress();
    }
    
    setVolume(value) {
        this.volume = value / 100;
        this.audio.volume = this.volume;
        
        const icon = document.getElementById('volumeBtn').querySelector('i');
        if (value === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (value < 50) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

// Уведомления
function showNotification(message, type = 'success') {
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) oldNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Выход из аккаунта
function logout() {
    if (confirm('Вы действительно хотите выйти?')) {
        if (window.player) {
            window.player.pause();
            window.player.audio.src = '';
        }
        
        localStorage.removeItem('melodymap_user');
        showNotification('Вы успешно вышли из аккаунта', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Попап профиля
function toggleProfilePopup() {
    const popup = document.getElementById('profilePopup');
    popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Проверка авторизации
    // Проверка авторизации
const user = JSON.parse(localStorage.getItem('melodymap_user')) || 
             JSON.parse(localStorage.getItem('melodymap_current_user')) || 
             { name: 'Фиксик' };

document.getElementById('greetingName').textContent = user.name || 'Фиксик';
document.getElementById('userName').textContent = user.name || 'Фиксик';
document.getElementById('userAvatar').textContent = (user.name || 'Ф')[0].toUpperCase();

// ОБНОВЛЕНО: Загружаем жанры пользователя
if (user.favoriteGenres) {
    const genresContainer = document.getElementById('userGenresContainer');
    if (genresContainer) {
        genresContainer.innerHTML = '';
        user.favoriteGenres.forEach(genre => {
            const tag = document.createElement('span');
            tag.className = 'genre-tag';
            tag.innerHTML = `<i class="fas fa-music"></i> ${genre}`;
            genresContainer.appendChild(tag);
        });
    }
}
    
    // Загрузка данных пользователя
    document.getElementById('greetingName').textContent = user.name || 'Фиксик';
    document.getElementById('userName').textContent = user.name || 'Фиксик';
    document.getElementById('userAvatar').textContent = (user.name || 'Ф')[0].toUpperCase();
    
    if (user.favoriteGenres) {
        const genresContainer = document.getElementById('userGenres');
        genresContainer.innerHTML = '';
        user.favoriteGenres.forEach(genre => {
            const tag = document.createElement('span');
            tag.className = 'genre-tag';
            tag.textContent = genre;
            genresContainer.appendChild(tag);
        });
    }
    
    // Инициализация плеера
    window.player = new MusicPlayer();
    window.player.loadTracks();
    
    // Обработчики для треков
    document.querySelectorAll('.track-item').forEach(track => {
        const trackBtn = track.querySelector('.track-btn');
        trackBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            player.playTrack(track.dataset.trackId);
        });
        
        track.addEventListener('click', function() {
            player.playTrack(track.dataset.trackId);
        });
    });
    
    // Обработчики для плейлистов
    document.querySelectorAll('.playlist-card').forEach(playlist => {
        playlist.addEventListener('click', function() {
            showNotification(`Плейлист "${this.dataset.playlist}" загружается...`, 'success');
        });
    });
    
    // Кнопки плеера
    document.getElementById('playBtn').addEventListener('click', () => player.togglePlay());
    document.getElementById('prevBtn').addEventListener('click', () => player.prevTrack());
    document.getElementById('nextBtn').addEventListener('click', () => player.nextTrack());
    document.getElementById('progressBar').addEventListener('click', (e) => player.seek(e));
    
    // Громкость
    document.getElementById('volumeSlider').addEventListener('input', function() {
        player.setVolume(this.value);
    });
    
    document.getElementById('volumeBtn').addEventListener('click', function() {
        const slider = document.getElementById('volumeSlider');
        if (slider.value > 0) {
            slider.dataset.prevValue = slider.value;
            slider.value = 0;
            player.setVolume(0);
        } else {
            slider.value = slider.dataset.prevValue || 80;
            player.setVolume(slider.value);
        }
    });
    
    // Профиль и выход
    document.getElementById('userProfile').addEventListener('click', toggleProfilePopup);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Закрытие попапа при клике вне
    document.addEventListener('click', function(event) {
        const popup = document.getElementById('profilePopup');
        const profileBtn = document.getElementById('userProfile');
        
        if (popup && profileBtn && !popup.contains(event.target) && !profileBtn.contains(event.target)) {
            popup.style.display = 'none';
        }
    });
    
    // Горячие клавиши
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' && !event.target.matches('input, textarea')) {
            event.preventDefault();
            if (window.player) {
                window.player.togglePlay();
            }
        }
        
        if (event.code === 'ArrowRight' && event.altKey) {
            event.preventDefault();
            if (window.player) {
                window.player.nextTrack();
            }
        }
        
        if (event.code === 'ArrowLeft' && event.altKey) {
            event.preventDefault();
            if (window.player) {
                window.player.prevTrack();
            }
        }
    });
    
    // Предупреждение при закрытии
    window.addEventListener('beforeunload', function(event) {
        if (window.player && window.player.isPlaying) {
            return 'Вы воспроизводите музыку. Вы уверены, что хотите уйти?';
        }
    });
});