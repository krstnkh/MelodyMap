// music-content.js - логика для динамического контента на музыкальной странице
// Версия для дипломного проекта MelodyMap

// База данных жанров, плейлистов и артистов
const musicDatabase = {
    genres: {
        'pop': {
            name: 'Поп',
            color: '#FF6B6B',
            playlists: [
                { name: 'Поп-хиты 2026', desc: 'Самые популярные треки года', tracks: 28, icon: 'fa-star' },
                { name: 'Поп-классика', desc: 'Вечная классика поп-музыки', tracks: 38, icon: 'fa-history' },
                { name: 'Танцевальная попса', desc: 'Для вечеринок и танцев', tracks: 22, icon: 'fa-music' },
                { name: 'Поп-баллады', desc: 'Лучшие поп-баллады всех времен', tracks: 18, icon: 'fa-heart' }
            ],
            artists: [
                { name: 'Taylor Swift', followers: '113,7K', icon: 'fa-user' },
                { name: 'The Weeknd', followers: '122,6K', icon: 'fa-user' },
                { name: 'Dua Lipa', followers: '65,3K', icon: 'fa-user' },
                { name: 'Ed Sheeran', followers: '97,5K', icon: 'fa-user' },
                { name: 'Ariana Grande', followers: '119,2K', icon: 'fa-user' },
                { name: 'Harry Styles', followers: '49,2K', icon: 'fa-user' }
            ],
            tracks: [
                { title: 'Blinding Lights', artist: 'The Weeknd', year: 2020 },
                { title: 'Bad Guy', artist: 'Billie Eilish', year: 2019 },
                { title: 'Shape of You', artist: 'Ed Sheeran', year: 2017 }
            ]
        },
        'rock': {
            name: 'Рок',
            color: '#5680E9',
            playlists: [
                { name: 'Рок-хиты 2026', desc: 'Лучшие рок-треки года', tracks: 28, icon: 'fa-star' },
                { name: 'Классика рока', desc: 'Великие рок-группы', tracks: 35, icon: 'fa-history' },
                { name: 'Альтернативный рок', desc: 'Современный альтернативный звук', tracks: 22, icon: 'fa-guitar' },
                { name: 'Хард-рок', desc: 'Мощный рок-саунд', tracks: 18, icon: 'fa-volume-up' }
            ],
            artists: [
                { name: 'Queen', followers: '45K', icon: 'fa-user' },
                { name: 'Linkin Park', followers: '38K', icon: 'fa-user' },
                { name: 'AC/DC', followers: '32K', icon: 'fa-user' },
                { name: 'Nirvana', followers: '36K', icon: 'fa-user' },
                { name: 'Foo Fighters', followers: '28K', icon: 'fa-user' },
                { name: 'The Beatles', followers: '55K', icon: 'fa-user' }
            ],
            tracks: [
                { title: 'Bohemian Rhapsody', artist: 'Queen', year: 1975 },
                { title: 'Smells Like Teen Spirit', artist: 'Nirvana', year: 1991 },
                { title: 'Sweet Child O Mine', artist: 'Guns N Roses', year: 1987 }
            ]
        },
        'hiphop': {
            name: 'Хип-Хоп',
            color: '#8860D0',
            playlists: [
                { name: 'Хип-Хоп 2026', desc: 'Новинки рэп-сцены', tracks: 22, icon: 'fa-star' },
                { name: 'Old School Rap', desc: 'Классика хип-хопа', tracks: 28, icon: 'fa-history' },
                { name: 'Трэп-музыка', desc: 'Современный трэп', tracks: 18, icon: 'fa-music' },
                { name: 'Рэп-баллады', desc: 'Лирический хип-хоп', tracks: 15, icon: 'fa-heart' }
            ],
            artists: [
                { name: 'Eminem', followers: '55K', icon: 'fa-user' },
                { name: 'Drake', followers: '60K', icon: 'fa-user' },
                { name: 'Kendrick Lamar', followers: '35K', icon: 'fa-user' },
                { name: 'Travis Scott', followers: '32K', icon: 'fa-user' },
                { name: 'Kanye West', followers: '40K', icon: 'fa-user' },
                { name: 'Snoop Dogg', followers: '38K', icon: 'fa-user' }
            ],
            tracks: [
                { title: 'Lose Yourself', artist: 'Eminem', year: 2002 },
                { title: 'God\'s Plan', artist: 'Drake', year: 2018 },
                { title: 'HUMBLE.', artist: 'Kendrick Lamar', year: 2017 }
            ]
        },
        'electronic': {
            name: 'Электронная',
            color: '#5AB9EA',
            playlists: [
                { name: 'Электро 2026', desc: 'Современная электроника', tracks: 24, icon: 'fa-star' },
                { name: 'Танцевальная музыка', desc: 'Для клубов и вечеринок', tracks: 30, icon: 'fa-music' },
                { name: 'Лоу-фай', desc: 'Расслабляющая электроника', tracks: 18, icon: 'fa-moon' },
                { name: 'Транс', desc: 'Эмбиентная электроника', tracks: 20, icon: 'fa-cloud' }
            ],
            artists: [
                { name: 'Daft Punk', followers: '30K', icon: 'fa-user' },
                { name: 'deadmau5', followers: '15K', icon: 'fa-user' },
                { name: 'Skrillex', followers: '25K', icon: 'fa-user' },
                { name: 'Avicii', followers: '35K', icon: 'fa-user' },
                { name: 'Marshmello', followers: '28K', icon: 'fa-user' },
                { name: 'Calvin Harris', followers: '32K', icon: 'fa-user' }
            ],
            tracks: [
                { title: 'One More Time', artist: 'Daft Punk', year: 2000 },
                { title: 'Wake Me Up', artist: 'Avicii', year: 2013 },
                { title: 'Bangarang', artist: 'Skrillex', year: 2011 }
            ]
        },
        'jazz': {
            name: 'Джаз',
            color: '#4ECDC4',
            playlists: [
                { name: 'Классический джаз', desc: 'Вечная джазовая классика', tracks: 25, icon: 'fa-history' },
                { name: 'Современный джаз', desc: 'Новое звучание джаза', tracks: 20, icon: 'fa-star' },
                { name: 'Джаз для релакса', desc: 'Спокойный джазовый звук', tracks: 15, icon: 'fa-moon' },
                { name: 'Свинг', desc: 'Ритмичный джаз', tracks: 18, icon: 'fa-music' }
            ],
            artists: [
                { name: 'Louis Armstrong', followers: '18K', icon: 'fa-user' },
                { name: 'Miles Davis', followers: '15K', icon: 'fa-user' },
                { name: 'Ella Fitzgerald', followers: '12K', icon: 'fa-user' },
                { name: 'John Coltrane', followers: '10K', icon: 'fa-user' },
                { name: 'Frank Sinatra', followers: '25K', icon: 'fa-user' },
                { name: 'Norah Jones', followers: '22K', icon: 'fa-user' }
            ],
            tracks: [
                { title: 'Take Five', artist: 'Dave Brubeck', year: 1959 },
                { title: 'What a Wonderful World', artist: 'Louis Armstrong', year: 1967 },
                { title: 'So What', artist: 'Miles Davis', year: 1959 }
            ]
        }
    },
    
    // Дополнительные жанры для случайного выбора
    additionalGenres: ['R&B', 'Кантри', 'Регги', 'Блюз', 'Метал', 'Латино', 'Фолк', 'Соул']
};

// Функция для получения или создания данных жанра
function getOrCreateGenreData(genreName) {
    // Сначала пытаемся найти в базе
    const existingData = getGenreData(genreName);
    if (existingData) {
        return existingData;
    }
    
    // Если нет в базе - создаем на лету
    console.log(`Жанр "${genreName}" не найден в базе, создаем базовые данные`);
    
    // Базовые цвета для разных жанров
    const colorMap = {
        'кантри': '#84CEEB',
        'r&b': '#C1C8E4',
        'латино': '#FF6B6B',
        'k-pop': '#5AB9EA',
        'инди': '#4ECDC4',
        'классика': '#8860D0',
        'металл': '#333333',
        'регги': '#FFD166',
        'блюз': '#5680E9',
        'фолк': '#44A08D',
        'соул': '#8A2BE2'
    };
    
    const defaultColor = colorMap[genreName.toLowerCase()] || '#888888';
    
    // Создаем базовые данные для жанра
    const baseArtists = [
        { name: `Лучший исполнитель (${genreName})`, followers: '20K', icon: 'fa-user' },
        { name: `Известный артист (${genreName})`, followers: '15K', icon: 'fa-user' },
        { name: `Новый проект (${genreName})`, followers: '5K', icon: 'fa-user' },
        { name: `Классик жанра (${genreName})`, followers: '25K', icon: 'fa-user' }
    ];
    
    const basePlaylists = [
        { name: `Хиты ${genreName}`, desc: `Самые популярные треки в жанре ${genreName}`, tracks: 20, icon: 'fa-star' },
        { name: `Классика ${genreName}`, desc: `Вечные композиции жанра`, tracks: 25, icon: 'fa-history' },
        { name: `Для настроения (${genreName})`, desc: `Треки для расслабления`, tracks: 18, icon: 'fa-moon' },
        { name: `Для вечеринки (${genreName})`, desc: `Энергичные композиции`, tracks: 22, icon: 'fa-music' }
    ];
    
    const baseTracks = [
        { title: `Главный хит - ${genreName}`, artist: `Известный артист`, year: 2023 },
        { title: `Классика - ${genreName}`, artist: `Легенда жанра`, year: 2010 },
        { title: `Новинка - ${genreName}`, artist: `Молодой талант`, year: 2024 }
    ];
    
    return {
        name: genreName,
        color: defaultColor,
        playlists: basePlaylists,
        artists: baseArtists,
        tracks: baseTracks
    };
}

// Обновление приветственного текста в зависимости от жанров
function updateGreetingText(userGenres) {
    const greetingText = document.getElementById('greetingText');
    const recommendationSubtitle = document.getElementById('recommendationSubtitle');
    
    if (!greetingText) return;
    
    if (userGenres.length === 0) {
        greetingText.textContent = 'Рады видеть вас снова. Мы подобрали для вас лучшие рекомендации:';
        if (recommendationSubtitle) {
            recommendationSubtitle.textContent = 'Наши лучшие подборки для вас';
        }
    } else if (userGenres.length === 1) {
        greetingText.textContent = `Рады видеть вас снова. Вот музыка в жанре ${userGenres[0]}, подобранная специально для вас:`;
        if (recommendationSubtitle) {
            recommendationSubtitle.textContent = `Рекомендации в жанре ${userGenres[0]}`;
        }
    } else {
        greetingText.textContent = 'Рады видеть вас снова. Вот музыка, подобранная по вашим жанрам:';
        if (recommendationSubtitle) {
            recommendationSubtitle.textContent = `Рекомендации по вашим жанрам: ${userGenres.slice(0, 3).join(', ')}${userGenres.length > 3 ? '...' : ''}`;
        }
    }
}

// Обновляем рекомендации на основе жанров
function updateRecommendations(userGenres) {
    const container = document.getElementById('recommendationsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    let allTracks = [];
    
    if (userGenres.length === 0) {
        // Если нет жанров - случайные треки из всех жанров
        Object.values(musicDatabase.genres).forEach(genre => {
            if (genre.tracks) {
                allTracks = allTracks.concat(genre.tracks);
            }
        });
    } else {
        // Треки из выбранных жанров
        userGenres.forEach(genreName => {
            const genreData = getOrCreateGenreData(genreName);
            if (genreData && genreData.tracks) {
                allTracks = allTracks.concat(genreData.tracks);
            }
        });
    }
    
    // Если треков мало, добавляем стандартные
    if (allTracks.length < 4) {
        const defaultTracks = [
            { title: 'Bohemian Rhapsody', artist: 'Queen • Рок • 1975', year: 1975, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
            { title: 'Blinding Lights', artist: 'The Weeknd • Поп • 2020', year: 2020, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
            { title: 'Lose Yourself', artist: 'Eminem • Хип-Хоп • 2002', year: 2002, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
            { title: 'Take Five', artist: 'Dave Brubeck • Джаз • 1959', year: 1959, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' }
        ];
        allTracks = allTracks.concat(defaultTracks.slice(0, 4 - allTracks.length));
    }
    
    // Выбираем 4 трека
    const shuffled = [...allTracks]
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    
    shuffled.forEach((track, index) => {
        const trackElement = document.createElement('div');
        trackElement.className = 'track-item';
        trackElement.dataset.trackId = index + 1;
        trackElement.dataset.audio = track.audio || `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${index + 1}.mp3`;
        trackElement.innerHTML = `
            <div class="track-number">${index + 1}</div>
            <div class="track-info">
                <div class="track-title">${track.title}</div>
                <div class="track-artist">${track.artist}</div>
            </div>
            <div class="track-duration">${track.duration || '3:45'}</div>
            <button class="track-btn"><i class="fas fa-play"></i></button>
        `;
        
        container.appendChild(trackElement);
    });
}

// Основная функция инициализации
function initializeMusicContent() {
    console.log('Инициализация музыкального контента...');
    
    // 1. Пробуем получить пользователя из разных мест
    let user = JSON.parse(localStorage.getItem('melodymap_user'));
    
    if (!user) {
        user = JSON.parse(localStorage.getItem('melodymap_current_user'));
    }
    
    // 2. Если пользователь не найден, пробуем получить из create-account-step2.html
    if (!user || !user.name) {
        // Проверяем сохраненные жанры из второго шага
        const savedGenres = JSON.parse(localStorage.getItem('userFavoriteGenres') || '[]');
        
        if (savedGenres.length > 0) {
            user = {
                name: 'Новый пользователь',
                favoriteGenres: savedGenres.map(g => g.name || g),
                isLoggedIn: true
            };
            console.log('Создан пользователь из сохраненных жанров:', user.favoriteGenres);
        }
    }
    
    // 3. Если всё еще нет, создаем демо-пользователя БЕЗ жанров
    if (!user) {
        console.warn('Пользователь не найден, создаем демо-пользователя');
        user = {
            name: 'Кристина',
            favoriteGenres: [] // Пустой массив для демо
        };
    }
    
    // 4. НЕ устанавливаем дефолтные жанры - оставляем как есть
    if (!user.favoriteGenres) {
        user.favoriteGenres = [];
    }
    
    // 5. Сохраняем пользователя для совместимости
    localStorage.setItem('melodymap_user', JSON.stringify(user));
    
    const userGenres = user.favoriteGenres;
    const userName = user.name || user.username || 'Фиксик';
    
    console.log('Имя пользователя:', userName);
    console.log('Жанры пользователя:', userGenres);
    console.log('Количество жанров:', userGenres.length);
    
    // Обновляем интерфейс пользователя
    updateUserInterface(userName, userGenres);
    
    // === ВАЖНО: Обновляем приветственный текст на основе жанров ===
    const greetingText = document.getElementById('greetingText');
    const recommendationSubtitle = document.getElementById('recommendationSubtitle');
    
    if (greetingText) {
        if (userGenres.length === 0) {
            greetingText.textContent = 'Рады видеть вас снова. Мы подобрали для вас лучшие рекомендации:';
            if (recommendationSubtitle) {
                recommendationSubtitle.textContent = 'Наши лучшие подборки для вас';
            }
        } else if (userGenres.length === 1) {
            greetingText.textContent = `Рады видеть вас снова. Вот музыка в жанре ${userGenres[0]}, подобранная специально для вас:`;
            if (recommendationSubtitle) {
                recommendationSubtitle.textContent = `Рекомендации в жанре ${userGenres[0]}`;
            }
        } else {
            greetingText.textContent = 'Рады видеть вас снова. Вот музыка, подобранная по вашим жанрам:';
            if (recommendationSubtitle) {
                recommendationSubtitle.textContent = `Рекомендации по вашим жанрам: ${userGenres.slice(0, 3).join(', ')}${userGenres.length > 3 ? '...' : ''}`;
            }
        }
    }
    
    // === ВАЖНО: Загружаем рекомендации на основе жанров ===
    const container = document.getElementById('recommendationsContainer');
    if (container) {
        container.innerHTML = '';
        
        let allTracks = [];
        
        if (userGenres.length === 0) {
            // Если нет жанров - случайные треки из всех жанров
            Object.values(musicDatabase.genres).forEach(genre => {
                if (genre.tracks) {
                    allTracks = allTracks.concat(genre.tracks);
                }
            });
        } else {
            // Треки из выбранных жанров
            userGenres.forEach(genreName => {
                const genreData = getOrCreateGenreData(genreName);
                if (genreData && genreData.tracks) {
                    allTracks = allTracks.concat(genreData.tracks);
                }
            });
        }
        
        // Если треков мало, добавляем стандартные
        if (allTracks.length < 4) {
            const defaultTracks = [
                { title: 'Bohemian Rhapsody', artist: 'Queen • Рок • 1975', year: 1975, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
                { title: 'Blinding Lights', artist: 'The Weeknd • Поп • 2020', year: 2020, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
                { title: 'Lose Yourself', artist: 'Eminem • Хип-Хоп • 2002', year: 2002, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
                { title: 'Take Five', artist: 'Dave Brubeck • Джаз • 1959', year: 1959, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' }
            ];
            allTracks = allTracks.concat(defaultTracks.slice(0, 4 - allTracks.length));
        }
        
        // Выбираем 4 трека
        const shuffled = [...allTracks]
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
        
        shuffled.forEach((track, index) => {
            const trackElement = document.createElement('div');
            trackElement.className = 'track-item';
            trackElement.dataset.trackId = index + 1;
            trackElement.dataset.audio = track.audio || `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${index + 1}.mp3`;
            trackElement.innerHTML = `
                <div class="track-number">${index + 1}</div>
                <div class="track-info">
                    <div class="track-title">${track.title}</div>
                    <div class="track-artist">${track.artist}</div>
                </div>
                <div class="track-duration">${track.duration || '3:45'}</div>
                <button class="track-btn"><i class="fas fa-play"></i></button>
            `;
            
            container.appendChild(trackElement);
        });
    }
    
    // === ВАЖНО: Генерируем структурированные разделы по жанрам ===
    generateContentByGenres(userGenres);
    
    // Настраиваем обработчики
    setupEventHandlers();
    
    // Добавляем навигацию по жанрам
    setupGenreNavigation();
}

// === ВАЖНО: Добавляем функцию generateContentByGenres ===
function generateContentByGenres(userGenres) {
    const container = document.getElementById('genreSectionsContainer');
    if (!container) {
        console.error('Контейнер genreSectionsContainer не найден');
        return;
    }
    
    container.innerHTML = '';
    
    // Получаем массив объектов жанров
    const genreObjects = userGenres.map(genre => getOrCreateGenreData(genre));
    
    if (userGenres.length === 0) {
        // Если нет жанров - показываем сообщение и 4 случайных жанра
        container.innerHTML = `
            <section class="no-genres-section">
                <div class="section-header">
                    <h3>Вы не выбрали жанры</h3>
                    <p>Поэтому мы предложим вам наши рекомендации</p>
                </div>
                
                <div class="random-genres-grid">
                    ${getRandomGenres(4).map(genre => createGenreSectionHTML(genre, 'random')).join('')}
                </div>
            </section>
        `;
    } else if (userGenres.length === 1) {
        // 1 жанр: одна полная секция
        container.innerHTML = createGenreSectionHTML(genreObjects[0], 'full');
    } else if (userGenres.length === 2) {
        // 2 жанра: две секции рядом
        container.innerHTML = `
            <div class="genre-sections-row">
                ${createGenreSectionHTML(genreObjects[0], 'left')}
                ${createGenreSectionHTML(genreObjects[1], 'right')}
            </div>
        `;
    } else if (userGenres.length === 3) {
        // 3 жанра: сверху первый, снизу два остальных рядом
        container.innerHTML = `
            ${createGenreSectionHTML(genreObjects[0], 'top')}
            <div class="genre-sections-row">
                ${createGenreSectionHTML(genreObjects[1], 'left')}
                ${createGenreSectionHTML(genreObjects[2], 'right')}
            </div>
        `;
    } else {
        // 4+ жанров: сетка 2x2
        let row1 = '';
        let row2 = '';
        
        genreObjects.slice(0, 4).forEach((genre, index) => {
            if (index < 2) {
                row1 += createGenreSectionHTML(genre, index === 0 ? 'left' : 'right');
            } else {
                row2 += createGenreSectionHTML(genre, index === 2 ? 'left' : 'right');
            }
        });
        
        container.innerHTML = `
            <div class="genre-sections-row">
                ${row1}
            </div>
            <div class="genre-sections-row">
                ${row2}
            </div>
        `;
    }
}

// === ВАЖНО: Вспомогательные функции для структурированных секций ===
function createGenreSectionHTML(genreData, position) {
    const playlistsToShow = genreData.playlists ? genreData.playlists.slice(0, 2) : [
        { name: `Хиты ${genreData.name}`, desc: `Лучшие треки жанра`, tracks: 20, icon: 'fa-star' },
        { name: `Классика ${genreData.name}`, desc: `Вечная классика`, tracks: 25, icon: 'fa-history' }
    ];
    
    return `
        <div class="genre-section ${position}">
            <div class="section-header">
                <h3>${genreData.name}</h3>
                <a href="search.html?genre=${genreData.name.toLowerCase()}" class="see-all">Все в жанре</a>
            </div>
            
            <div class="playlists-grid-small">
                ${playlistsToShow.map((playlist, index) => `
                    <div class="playlist-card-small">
                        <div class="playlist-cover-small" style="background: linear-gradient(135deg, ${genreData.color || '#5680E9'} 0%, ${lightenColor(genreData.color || '#5680E9', 30)} 100%)">
                            <i class="fas ${playlist.icon || getDefaultPlaylistIcon(index)}"></i>
                        </div>
                        <div class="playlist-info-small">
                            <h4 class="playlist-title-small">${playlist.name}</h4>
                            <p class="playlist-desc-small">${playlist.desc}</p>
                            <span class="track-count-small">${playlist.tracks} треков</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function getRandomGenres(count = 4) {
    const allGenres = Object.values(musicDatabase.genres);
    const shuffled = [...allGenres].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function getDefaultPlaylistIcon(index) {
    const icons = ['fa-star', 'fa-history', 'fa-music', 'fa-heart'];
    return icons[index % icons.length];
}

// === ВАЖНО: Обновляем функцию loadRecommendations, если она используется где-то еще ===
function loadRecommendations() {
    // Просто вызываем логику, которая теперь в initializeMusicContent
    console.log('loadRecommendations вызван, но логика перенесена в initializeMusicContent');
}

// Обновление интерфейса пользователя
function updateUserInterface(userName, userGenres) {
    // Имя пользователя
    document.getElementById('greetingName').textContent = userName;
    document.getElementById('userName').textContent = userName;
    document.getElementById('userAvatar').textContent = (userName || 'Ф')[0].toUpperCase();
    
    // Жанры пользователя
    updateUserGenres(userGenres);
    
    // Количество любимых треков
    updateFavoriteTracksCount();
}

// Обновление жанров пользователя
function updateUserGenres(genres) {
    const container = document.getElementById('userGenresContainer');
    const greetingText = document.getElementById('greetingText');
    
    if (!container) {
        console.error('Контейнер для жанров не найден!');
        return;
    }
    
    container.innerHTML = '';
    
    if (genres.length === 0) {
        // Если жанров нет - особый текст
        greetingText.textContent = 'Рады видеть вас снова. Мы подобрали для вас рекомендации из разных жанров.';
        
        // Добавляем тег "Без жанров"
        const tag = document.createElement('span');
        tag.className = 'genre-tag no-genre';
        tag.innerHTML = `<i class="fas fa-question-circle"></i> Без жанров`;
        container.appendChild(tag);
        
        // Добавляем сообщение
        const message = document.createElement('div');
        message.className = 'no-genres-message';
        message.innerHTML = `
            <h3>Вы не выбрали жанры</h3>
            <p>Мы подобрали для вас рекомендации из разных жанров.</p>
        `;
        
        // Вставляем сообщение после welcome-section
        const welcomeSection = document.querySelector('.welcome-section');
        if (welcomeSection) {
            welcomeSection.insertAdjacentElement('afterend', message);
        }
    } else {
        // Показываем выбранные жанры
        greetingText.textContent = 'Рады видеть вас снова. Вот музыка, подобранная специально для вас:';
        genres.forEach(genre => {
            const tag = document.createElement('span');
            tag.className = 'genre-tag';
            tag.dataset.genre = genre;
            tag.innerHTML = `<i class="fas fa-music"></i> ${genre}`;
            
            tag.addEventListener('click', function() {
                const genreName = this.dataset.genre;
                scrollToGenreSection(genreName);
            });
            
            container.appendChild(tag);
        });
    }
}

// Плавная прокрутка к разделу жанра
function scrollToGenreSection(genreName) {
    // Создаем ID для секции
    const sectionId = `genre-${genreName.toLowerCase().replace(/\s+/g, '-').replace(/[&]/g, 'and')}`;
    const section = document.getElementById(sectionId);
    
    if (section) {
        // Плавная прокрутка к секции
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Добавляем подсветку на 1 секунду
        section.style.backgroundColor = 'rgba(86, 128, 233, 0.1)';
        section.style.transition = 'background-color 0.3s ease';
        
        setTimeout(() => {
            section.style.backgroundColor = '';
        }, 1000);
    }
}

// Обновление счетчика любимых треков
function updateFavoriteTracksCount() {
    const favorites = JSON.parse(localStorage.getItem('melodymap_favorites') || '[]');
    const countElement = document.querySelector('#favoritesCount');
    if (countElement) {
        countElement.textContent = `${favorites.length} трек${getRussianPlural(favorites.length, '', 'а', 'ов')}`;
    }
}       

// Генерация контента в зависимости от количества жанров
// Генерация контента в зависимости от количества жанров
function generateContentByGenres(userGenres) {
    const container = document.getElementById('genreSectionsContainer');
    if (!container) {
        console.error('Контейнер genreSectionsContainer не найден');
        return;
    }
    
    container.innerHTML = '';
    
    // Получаем массив объектов жанров
    const genreObjects = userGenres.map(genre => getOrCreateGenreData(genre));
    
    if (userGenres.length === 0) {
        // Если нет жанров - показываем сообщение и 4 случайных жанра
        container.innerHTML = `
            <section class="no-genres-section">
                <div class="section-header">
                    <h3>Вы не выбрали жанры</h3>
                    <p>Поэтому мы предложим вам наши рекомендации</p>
                </div>
                
                <div class="random-genres-grid">
                    ${getRandomGenres(4).map(genre => createGenreSectionHTML(genre, 'random')).join('')}
                </div>
            </section>
        `;
    } else if (userGenres.length === 1) {
        // 1 жанр: одна полная секция
        container.innerHTML = createGenreSectionHTML(genreObjects[0], 'full');
    } else if (userGenres.length === 2) {
        // 2 жанра: две секции рядом
        container.innerHTML = `
            <div class="genre-sections-row">
                ${createGenreSectionHTML(genreObjects[0], 'left')}
                ${createGenreSectionHTML(genreObjects[1], 'right')}
            </div>
        `;
    } else if (userGenres.length === 3) {
        // 3 жанра: сверху первый, снизу два остальных рядом
        container.innerHTML = `
            ${createGenreSectionHTML(genreObjects[0], 'top')}
            <div class="genre-sections-row">
                ${createGenreSectionHTML(genreObjects[1], 'left')}
                ${createGenreSectionHTML(genreObjects[2], 'right')}
            </div>
        `;
    } else {
        // 4+ жанров: сетка 2x2
        let row1 = '';
        let row2 = '';
        
        genreObjects.slice(0, 4).forEach((genre, index) => {
            if (index < 2) {
                row1 += createGenreSectionHTML(genre, index === 0 ? 'left' : 'right');
            } else {
                row2 += createGenreSectionHTML(genre, index === 2 ? 'left' : 'right');
            }
        });
        
        container.innerHTML = `
            <div class="genre-sections-row">
                ${row1}
            </div>
            <div class="genre-sections-row">
                ${row2}
            </div>
        `;
    }
}

// Функция для создания HTML секции жанра
function createGenreSectionHTML(genreData, position) {
    const playlistsToShow = genreData.playlists ? genreData.playlists.slice(0, 2) : [
        { name: `Хиты ${genreData.name}`, desc: `Лучшие треки жанра`, tracks: 20, icon: 'fa-star' },
        { name: `Классика ${genreData.name}`, desc: `Вечная классика`, tracks: 25, icon: 'fa-history' }
    ];
    
    return `
        <div class="genre-section ${position}">
            <div class="section-header">
                <h3>${genreData.name}</h3>
                <a href="search.html?genre=${genreData.name.toLowerCase()}" class="see-all">Все в жанре</a>
            </div>
            
            <div class="playlists-grid-small">
                ${playlistsToShow.map((playlist, index) => `
                    <div class="playlist-card-small">
                        <div class="playlist-cover-small" style="background: linear-gradient(135deg, ${genreData.color || '#5680E9'} 0%, ${lightenColor(genreData.color || '#5680E9', 30)} 100%)">
                            <i class="fas ${playlist.icon || getDefaultPlaylistIcon(index)}"></i>
                        </div>
                        <div class="playlist-info-small">
                            <h4 class="playlist-title-small">${playlist.name}</h4>
                            <p class="playlist-desc-small">${playlist.desc}</p>
                            <span class="track-count-small">${playlist.tracks} треков</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Функция для получения 4 случайных жанров
function getRandomGenres(count = 4) {
    const allGenres = Object.values(musicDatabase.genres);
    const shuffled = [...allGenres].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Функция для показа плейлистов по выбранным жанрам
function showGenrePlaylistsSection(genres) {
    const section = document.getElementById('genrePlaylistsSection');
    const container = document.getElementById('genrePlaylists');
    const title = document.getElementById('genrePlaylistsTitle');
    
    if (!section || !container) {
        console.error('Секция или контейнер для плейлистов по жанрам не найдены');
        return;
    }
    
    container.innerHTML = '';
    
    if (genres.length === 0) {
        // Скрываем секцию, если нет жанров
        section.style.display = 'none';
        return;
    }
    
    // Показываем секцию
    section.style.display = 'block';
    
    if (genres.length === 1) {
        const genreData = getOrCreateGenreData(genres[0]);
        title.textContent = `Плейлисты в жанре ${genreData?.name || genres[0]}`;
    } else {
        title.textContent = 'Плейлисты по вашим жанрам';
    }
    
    // Собираем плейлисты (по 1 от каждого жанра)
    let allPlaylists = [];
    genres.forEach(genre => {
        const genreData = getOrCreateGenreData(genre);
        if (genreData && genreData.playlists) {
            // Берем 1 плейлист из каждого жанра
            const genrePlaylists = genreData.playlists.slice(0, 1);
            allPlaylists = allPlaylists.concat(genrePlaylists);
        }
    });
    
    // Если плейлистов мало, добавляем больше
    if (allPlaylists.length < 4) {
        genres.forEach(genre => {
            if (allPlaylists.length >= 4) return;
            
            const genreData = getOrCreateGenreData(genre);
            if (genreData && genreData.playlists) {
                // Берем еще один плейлист из тех же жанров
                const additionalPlaylists = genreData.playlists.slice(1, 2);
                allPlaylists = allPlaylists.concat(additionalPlaylists);
            }
        });
    }
    
    // Ограничиваем общее количество (максимум 4)
    allPlaylists = allPlaylists.slice(0, 4);
    
    // Если все еще мало, добавляем общие плейлисты
    if (allPlaylists.length < 4) {
        const generalPlaylists = [
            { name: 'Популярное сейчас', desc: 'Тренды музыкальной индустрии', tracks: 25, icon: 'fa-fire' },
            { name: 'Новинки недели', desc: 'Свежие релизы', tracks: 15, icon: 'fa-bolt' },
            { name: 'Топ чартов', desc: 'Самые популярные треки', tracks: 20, icon: 'fa-chart-line' },
            { name: 'Для настроения', desc: 'Музыка под ваше настроение', tracks: 18, icon: 'fa-smile' }
        ];
        allPlaylists = allPlaylists.concat(generalPlaylists.slice(0, 4 - allPlaylists.length));
    }
    
    // Цвета для плейлистов
    const colors = [
        'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
        'linear-gradient(135deg, #5680E9 0%, #8860D0 100%)',
        'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
        'linear-gradient(135deg, #FFD166 0%, #FFB347 100%)'
    ];
    
    // Создаем карточки плейлистов
    allPlaylists.forEach((playlist, index) => {
        const card = document.createElement('div');
        card.className = 'playlist-card';
        card.innerHTML = `
            <div class="playlist-cover" style="background: ${colors[index % colors.length]}">
                <i class="fas ${playlist.icon || 'fa-music'}"></i>
            </div>
            <div class="playlist-info">
                <h4 class="playlist-title">${playlist.name}</h4>
                <p class="playlist-desc">${playlist.desc}</p>
                <span class="track-count">${playlist.tracks} треков</span>
            </div>
        `;
        
        // Добавляем обработчик клика
        card.addEventListener('click', function() {
            const playlistName = this.querySelector('.playlist-title').textContent;
            console.log(`Плейлист "${playlistName}" выбран`);
        });
        
        container.appendChild(card);
    });
}

// Функция для показа исполнителей
function showArtistsSection(genres) {
    const section = document.getElementById('artistsSection');
    const container = document.getElementById('artistsContainer');
    const title = document.getElementById('artistsTitle');
    
    if (!section || !container) {
        console.error('Секция или контейнер для артистов не найдены');
        return;
    }
    
    container.innerHTML = '';
    
    if (genres.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    title.textContent = genres.length === 1 ? 
        `Исполнители в жанре ${getOrCreateGenreData(genres[0])?.name || genres[0]}` : 
        'Исполнители ваших жанров';
    
    // Собираем артистов из выбранных жанров
    let allArtists = [];
    genres.forEach(genre => {
        const genreData = getOrCreateGenreData(genre);
        if (genreData && genreData.artists) {
            // Берем по 2 артиста из каждого жанра
            const genreArtists = genreData.artists.slice(0, 2).map(artist => ({
                ...artist,
                genre: genreData.name
            }));
            allArtists = allArtists.concat(genreArtists);
        }
    });
    
    // Если артистов мало, добавляем еще
    if (allArtists.length < 4) {
        genres.forEach(genre => {
            if (allArtists.length >= 4) return;
            
            const genreData = getOrCreateGenreData(genre);
            if (genreData && genreData.artists) {
                const additionalArtists = genreData.artists.slice(2, 4).map(artist => ({
                    ...artist,
                    genre: genreData.name
                }));
                allArtists = allArtists.concat(additionalArtists);
            }
        });
    }
    
    // Ограничиваем до 4 артистов
    allArtists = allArtists.slice(0, 4);
    
    // Цвета для аватаров артистов
    const colors = ['#FF6B6B', '#5680E9', '#4ECDC4', '#8860D0'];
    
    // Создаем карточки артистов
    allArtists.forEach((artist, index) => {
        const card = document.createElement('div');
        card.className = 'artist-card';
        card.innerHTML = `
            <div class="artist-avatar" style="background: ${colors[index % colors.length]}">
                <i class="fas ${artist.icon || 'fa-user'}"></i>
            </div>
            <div class="artist-info">
                <div class="artist-name">${artist.name}</div>
                <div class="artist-genre">${artist.genre}</div>
                <div class="artist-followers">${artist.followers} подписчиков</div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Функция для загрузки рекомендаций дня
function loadRecommendations() {
    const container = document.getElementById('recommendationsContainer');
    
    if (!container) {
        console.error('Контейнер для рекомендаций не найден');
        return;
    }
    
    container.innerHTML = '';
    
    // Собираем все треки из базы данных
    let allTracks = [];
    Object.values(musicDatabase.genres).forEach(genre => {
        if (genre.tracks) {
            genre.tracks.forEach(track => {
                allTracks.push({
                    ...track,
                    genre: genre.name
                });
            });
        }
    });
    
    // Добавляем стандартные треки, если недостаточно
    if (allTracks.length < 4) {
        const defaultTracks = [
            { title: 'Bohemian Rhapsody', artist: 'Queen', genre: 'Рок', year: 1975 },
            { title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Поп', year: 2020 },
            { title: 'Lose Yourself', artist: 'Eminem', genre: 'Хип-Хоп', year: 2002 },
            { title: 'Take Five', artist: 'Dave Brubeck', genre: 'Джаз', year: 1959 }
        ];
        allTracks = allTracks.concat(defaultTracks.slice(0, 4 - allTracks.length));
    }
    
    // Рандомно выбираем 4 трека
    const shuffled = [...allTracks]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
    
    // Создаем элементы треков
    shuffled.forEach((track, index) => {
        const trackElement = document.createElement('div');
        trackElement.className = 'track-item';
        trackElement.dataset.trackId = `rec-${index + 1}`;
        trackElement.innerHTML = `
            <div class="track-number">${index + 1}</div>
            <div class="track-info">
                <div class="track-title">${track.title}</div>
                <div class="track-artist">${track.artist} • ${track.genre} • ${track.year}</div>
            </div>
            <div class="track-duration">${track.duration || '3:45'}</div>
            <button class="track-btn"><i class="fas fa-play"></i></button>
        `;
        
        container.appendChild(trackElement);
    });
}
// Генерация раздела для жанра
function generateGenreSection(genre) {
    const container = document.getElementById('genreSectionsContainer');
    const genreData = getOrCreateGenreData(genre);
    
    if (!container || !genreData) {
        console.error('Контейнер для разделов или данные жанра не найдены');
        return;
    }
    
    const section = document.createElement('section');
    section.className = 'genre-section';
    
    // Создаем уникальный ID для навигации
    const sectionId = `genre-${genre.toLowerCase().replace(/\s+/g, '-').replace(/[&]/g, 'and')}`;
    section.id = sectionId;
    
    // Определяем сколько плейлистов показывать (все или максимум 4)
    const playlistsToShow = genreData.playlists.slice(0, 4); // Показываем до 4 плейлистов
    
    section.innerHTML = `
        <div class="section-header">
            <h3>${genreData.name}</h3>
            <a href="#" class="see-all" onclick="event.preventDefault(); scrollToTop();">Наверх</a>
        </div>
        
        <div class="playlists-grid">
            ${playlistsToShow.map((playlist, index) => `
                <div class="playlist-card">
                    <div class="playlist-cover" style="background: linear-gradient(135deg, ${genreData.color} 0%, ${lightenColor(genreData.color, 30)} 100%)">
                        <i class="fas ${playlist.icon || getDefaultPlaylistIcon(index)}"></i>
                    </div>
                    <div class="playlist-info">
                        <h4 class="playlist-title">${playlist.name}</h4>
                        <p class="playlist-desc">${playlist.desc}</p>
                        <span class="track-count">${playlist.tracks} треков</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Добавляем обработчик для кнопки "Наверх"
    setTimeout(() => {
        section.querySelector('.see-all').addEventListener('click', function(e) {
            e.preventDefault();
            scrollToTop();
        });
        
        // Добавляем обработчики клика для всех плейлистов
        section.querySelectorAll('.playlist-card').forEach(card => {
            card.addEventListener('click', function() {
                const playlistName = this.querySelector('.playlist-title').textContent;
                console.log(`Плейлист "${playlistName}" выбран`);
                // Здесь можно добавить логику открытия плейлиста
            });
        });
    }, 100);
    
    container.appendChild(section);
}

// Функция для получения иконки плейлиста по умолчанию
function getDefaultPlaylistIcon(index) {
    const icons = ['fa-star', 'fa-history', 'fa-music', 'fa-heart'];
    return icons[index % icons.length];
}

// Прокрутка наверх
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Загрузка рекомендаций
function loadRecommendations() {
    const container = document.getElementById('recommendationsContainer');
    if (!container) {
        console.error('Контейнер для рекомендаций не найден');
        return;
    }
    
    container.innerHTML = '';
    
    // Собираем все треки из базы данных
    let allTracks = [];
    Object.values(musicDatabase.genres).forEach(genre => {
        if (genre.tracks) {
            allTracks = allTracks.concat(genre.tracks);
        }
    });
    
    // Добавляем стандартные треки, если недостаточно
    if (allTracks.length < 4) {
        const defaultTracks = [
            { title: 'Bohemian Rhapsody', artist: 'Queen • Рок • 1975', year: 1975, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
            { title: 'Blinding Lights', artist: 'The Weeknd • Поп • 2020', year: 2020, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
            { title: 'Lose Yourself', artist: 'Eminem • Хип-Хоп • 2002', year: 2002, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
            { title: 'Take Five', artist: 'Dave Brubeck • Джаз • 1959', year: 1959, audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' }
        ];
        allTracks = allTracks.concat(defaultTracks.slice(0, 4 - allTracks.length));
    }
    
    // Рандомно выбираем 4 трека
    const shuffled = [...allTracks]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
    
    shuffled.forEach((track, index) => {
        const trackElement = document.createElement('div');
        trackElement.className = 'track-item';
        trackElement.dataset.trackId = index + 1;
        trackElement.dataset.audio = track.audio || `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${index + 1}.mp3`;
        trackElement.innerHTML = `
            <div class="track-number">${index + 1}</div>
            <div class="track-info">
                <div class="track-title">${track.title}</div>
                <div class="track-artist">${track.artist || `${track.artistName} • ${track.genre || 'Поп'} • ${track.year || '2020'}`}</div>
            </div>
            <div class="track-duration">${track.duration || '3:45'}</div>
            <button class="track-btn"><i class="fas fa-play"></i></button>
        `;
        
        container.appendChild(trackElement);
    });
}

// Вспомогательные функции
function getGenreData(genreName) {
    // Ищем точное совпадение
    const genreKey = Object.keys(musicDatabase.genres).find(
        key => musicDatabase.genres[key].name.toLowerCase() === genreName.toLowerCase()
    );
    
    if (genreKey) return musicDatabase.genres[genreKey];
    
    // Ищем частичное совпадение для R&B, K-Pop и т.д.
    for (const key in musicDatabase.genres) {
        const dbName = musicDatabase.genres[key].name.toLowerCase();
        const searchName = genreName.toLowerCase();
        
        // Проверяем разные варианты написания
        if (searchName === 'r&b' && dbName.includes('rnb')) return musicDatabase.genres[key];
        if (searchName === 'k-pop' && dbName.includes('kpop')) return musicDatabase.genres[key];
        if (searchName.includes(dbName) || dbName.includes(searchName)) {
            return musicDatabase.genres[key];
        }
    }
    
    return null;
}

function getAllArtists() {
    const allArtists = [];
    Object.values(musicDatabase.genres).forEach(genre => {
        if (genre.artists) {
            genre.artists.forEach(artist => {
                allArtists.push({
                    ...artist,
                    genre: genre.name
                });
            });
        }
    });
    return allArtists;
}

function lightenColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    
    return '#' + (
        0x1000000 +
        (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1);
}

function getRussianPlural(number, one, two, five) {
    let n = Math.abs(number);
    n %= 100;
    if (n >= 5 && n <= 20) {
        return five;
    }
    n %= 10;
    if (n === 1) {
        return one;
    }
    if (n >= 2 && n <= 4) {
        return two;
    }
    return five;
}

// Настройка обработчиков событий
function setupEventHandlers() {
    // Никаких уведомлений при клике на плейлисты
}

// Настройка навигации по жанрам
function setupGenreNavigation() {
    // Добавляем плавную прокрутку для всех ссылок с якорями
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Пропускаем обычные ссылки без якорей
            if (href === '#' || href === '#!') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Показать уведомление (оставляем только для важных сообщений)
function showNotification(message, type = 'info') {
    // Отключаем все уведомления, кроме критически важных
    if (type !== 'error') {
        return;
    }
    
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = 'notification';
    
    if (type === 'success') {
        notification.classList.add('success');
    }
    
    notification.style.display = 'block';
    notification.style.animation = 'none';
    setTimeout(() => {
        notification.style.animation = 'slideIn 3s ease';
    }, 10);
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализируем музыкальный контент...');
    initializeMusicContent();
});

// Экспорт для использования в других файлах
window.MusicContent = {
    initialize: initializeMusicContent,
    scrollToGenreSection: scrollToGenreSection,
    scrollToTop: scrollToTop
};
