// main.js - JavaScript для главной страницы

// Жанры музыкальных направлений
const MELODY_MAP = [
    {
        name: "Поп",
        color: "#5680E9",
        icon: "fas fa-microphone-alt",
        desc: "Простой жанр с запоминающимися мелодиями"
    },
    {
        name: "Хип-Хоп",
        color: "#8860D0",
        icon: "fas fa-volume-up",
        desc: "Ритмичная музыка с речитативом, битом и культурным влиянием"
    },
    {
        name: "Рок",
        color: "#5AB9EA",
        icon: "fa-solid fa-fire",
        desc: "Энергичный звук с гитарами, барабанами и экспрессивным вокалом"
    },
    {
        name: "Кантри",
        color: "#84CEEB",
        icon: "fas fa-hat-cowboy",
        desc: "Народная музыка США с историями о жизни, любви и природе"
    },
    {
        name: "Электронная",
        color: "#ADB4CD",
        icon: "fa-solid fa-bolt",
        desc: "Музыка, созданная с помощью синтезаторов и цифровых технологий"
    },
    {
        name: "R&B",
        color: "#5680E9",
        icon: "fa-solid fa-record-vinyl",
        desc: "Ритм-энд-блюз с элементами соула, госпела и джаза"
    },
    {
        name: "Латино",
        color: "#8860D0",
        icon: "fas fa-heart",
        desc: "Танцевальная музыка Латинской Америки с яркими ритмами"
    },
    {
        name: "K-Pop",
        color: "#5AB9EA",
        icon: "fas fa-star",
        desc: "Корейская поп-музыка с тщательно продуманными выступлениями"
    },
    {
        name: "Инди",
        color: "#84CEEB",
        icon: "fas fa-compact-disc",
        desc: "Независимая музыка, созданная вне крупных лейблов"
    },
    {
        name: "Джаз",
        color: "#ADB4CD",
        icon: "fas fa-music",
        desc: "Импровизация, сложные гармонии и ритмическая свобода"
    },
    {
        name: "Классика",
        color: "#5680E9",
        icon: "fa-solid fa-landmark",
        desc: "Академическая музыка разных эпох и композиторов"
    },
    {
        name: "Металл",
        color: "#8860D0",
        icon: "fas fa-guitar",
        desc: "Тяжёлый гитарный звук, мощные риффы и энергичные ритмы"
    },
    {
        name: "Регги",
        color: "#5AB9EA",
        icon: "fas fa-sun",
        desc: "Ямайская музыка с характерным офф-битом и социальными темами"
    },
    {
        name: "Блюз",
        color: "#84CEEB",
        icon: "fa-solid fa-road",
        desc: "Афроамериканская народная музыка с эмоциональной глубиной"
    }
];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('MelodyMap загружено!');
    
    // Инициализация всех модулей
    initMobileMenu();
    initGenresSection();
    initVisualizer();
    initScrollAnimations();
    initGenreCardHover();
});

// Мобильное меню
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
        
        // Меняем иконку
        const icon = this.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
        });
    });
}

// Заполнение секции жанров
function initGenresSection() {
    const container = document.getElementById('genresContainer');
    if (!container) return;
    
    // Очищаем контейнер
    container.innerHTML = '';
    
    // Создаём карточки для каждого жанра
    MELODY_MAP.forEach(genre => {
        const card = document.createElement('div');
        card.className = 'genre-card';
        card.style.borderTopColor = genre.color;
        card.dataset.genre = genre.name.toLowerCase();
        
        card.innerHTML = `
            <div class="genre-icon" style="color: ${genre.color};">
                <i class="${genre.icon}"></i>
            </div>
            <h3 class="genre-name">${genre.name}</h3>
            <p class="genre-desc">${genre.desc}</p>
            <button class="genre-btn" onclick="goToGenre('${genre.name}')" 
                    style="background-color: ${genre.color}20; color: ${genre.color};">
                <i class="fas fa-arrow-right"></i> Изучить
            </button>
        `;
        
        container.appendChild(card);
    });
}

// Анимация визуализатора
function initVisualizer() {
    const visualizer = document.getElementById('visualizer');
    if (!visualizer) return;
    
    const bars = visualizer.querySelectorAll('.bar');
    
    function animateBars() {
        bars.forEach(bar => {
            const randomHeight = Math.floor(Math.random() * 60) + 20;
            bar.style.height = `${randomHeight}%`;
        });
    }
    
    // Анимируем каждые 300мс
    setInterval(animateBars, 300);
    animateBars(); // Первый запуск
}

// Анимации при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за всеми секциями
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// Эффекты при наведении на карточки жанров
function initGenreCardHover() {
    document.addEventListener('mouseover', function(e) {
        const card = e.target.closest('.genre-card');
        if (card) {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        const card = e.target.closest('.genre-card');
        if (card) {
            card.style.transform = '';
            card.style.boxShadow = '';
        }
    });
}

// Глобальные функции
window.goToGenre = function(genreName) {
    console.log(`Переход к жанру: ${genreName}`);
    
    // В демо-версии показываем сообщение
    showGenreModal(genreName);
    
    // В реальном приложении:
    // window.location.href = `/genre/${encodeURIComponent(genreName.toLowerCase())}`;
};

function showGenreModal(genreName) {
    // Находим жанр
    const genre = MELODY_MAP.find(g => g.name === genreName);
    if (!genre) return;
    
    // Создаём модальное окно
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <div class="modal-icon" style="color: ${genre.color};">
                    <i class="${genre.icon}"></i>
                </div>
                <h3>${genre.name}</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>${genre.desc}</p>
                <div class="modal-features">
                    <div class="feature">
                        <i class="fas fa-history"></i>
                        <span>История развития</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-users"></i>
                        <span>Ключевые исполнители</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-music"></i>
                        <span>Примеры треков</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-video"></i>
                        <span>Видео с сурдопереводом</span>
                    </div>
                </div>
            </div>
                <div class="modal-footer">
                    <a href="register.html" class="btn btn-primary">
                        <i class="fas fa-user-plus"></i> Зарегистрироваться для доступа
                    </a>
                <button class="btn btn-outline" onclick="this.closest('.modal-overlay').remove()">
        Продолжить изучение страницы
        </button>
            </div>
        </div>
    `;
    
    // Стили модального окна
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        padding: 20px;
    `;
    
    document.body.appendChild(modal);
    
    // Закрытие при клике вне модалки
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Добавляем стили для модалки
    const style = document.createElement('style');
    style.textContent = `
        .modal-content {
            background: white;
            border-radius: 20px;
            max-width: 500px;
            width: 100%;
            overflow: hidden;
            animation: modalFadeIn 0.3s ease;
        }
        
        .modal-header {
            background: linear-gradient(135deg, ${genre.color}20 0%, ${genre.color}10 100%);
            padding: 30px;
            text-align: center;
            position: relative;
        }
        
        .modal-icon {
            font-size: 48px;
            margin-bottom: 15px;
        }
        
        .modal-header h3 {
            margin: 0;
            color: ${genre.color};
            font-size: 28px;
        }
        
        .modal-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 20px;
            color: #666;
            cursor: pointer;
            padding: 5px;
        }
        
        .modal-body {
            padding: 30px;
        }
        
        .modal-body p {
            color: #555;
            line-height: 1.6;
            margin-bottom: 25px;
        }
        
        .modal-features {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 20px;
        }
        
        .feature {
            display: flex;
            align-items: center;
            gap: 10px;
            color: #666;
            font-size: 14px;
        }
        
        .feature i {
            color: ${genre.color};
        }
        
        .modal-footer {
            padding: 20px 30px;
            background: #f8f9ff;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        @keyframes modalFadeIn {
            from {
                opacity: 0;
                transform: scale(0.9) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Обработка формы (если будет)
function handleFormSubmit(e) {
    e.preventDefault();
    alert('В демо-версии форма не отправляется. В реальном приложении здесь будет обработка данных.');
    return false;
}
