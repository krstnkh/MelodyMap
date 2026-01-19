// genre-system.js - Система валюты, чата, батлов и магазина

// Инициализация пользователя по умолчанию
function initializeUser() {
    const defaultUser = {
        id: 'user_' + Date.now(),
        name: 'Фиксик',
        melodicoins: 50, // Стартовые мелодикоины
        level: 1,
        achievements: []
    };
    
    if (!localStorage.getItem('melodymap_user')) {
        localStorage.setItem('melodymap_user', JSON.stringify(defaultUser));
    }
}

// Система валюты и достижений
const MusicCurrency = {
    name: "Мелодикоины",
    symbol: "♫",
    
    // Инициализация при первом запуске
    init: function() {
        initializeUser();
        this.updateBalanceDisplay();
    },
    
    // Получить баланс пользователя
    getUserBalance: function() {
        const user = JSON.parse(localStorage.getItem('melodymap_user') || '{}');
        return user.melodicoins || 0;
    },
    
    // Добавить мелодикоины
    addCoins: function(amount, reason) {
        const user = JSON.parse(localStorage.getItem('melodymap_user') || '{}');
        user.melodicoins = (user.melodicoins || 0) + amount;
        
        // Не позволяем уходить в минус
        if (user.melodicoins < 0) user.melodicoins = 0;
        
        localStorage.setItem('melodymap_user', JSON.stringify(user));
        
        // Записать в историю
        this.addHistory(amount, reason);
        
        // Показать уведомление
        if (amount > 0) {
            this.showNotification(`+${amount} ${this.symbol} за ${reason}`);
        }
        
        // Обновить отображение
        this.updateBalanceDisplay();
        
        return user.melodicoins;
    },
    
    // История транзакций
    addHistory: function(amount, reason) {
        const history = JSON.parse(localStorage.getItem('melodicoin_history') || '[]');
        history.push({
            date: new Date().toISOString(),
            amount: amount,
            reason: reason,
            genre: window.location.search.includes('genre=') ? 
                   new URLSearchParams(window.location.search).get('genre') : 'general'
        });
        localStorage.setItem('melodicoin_history', JSON.stringify(history.slice(-50))); // Храним последние 50
    },
    
    // Показать уведомление
    showNotification: function(message) {
        const notification = document.createElement('div');
        notification.className = 'currency-notification';
        notification.innerHTML = `
            <i class="fas fa-coins"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },
    
    // Обновить отображение баланса
    updateBalanceDisplay: function() {
        const balanceElements = document.querySelectorAll('.currency-balance');
        balanceElements.forEach(el => {
            el.textContent = `${this.getUserBalance()} ${this.symbol}`;
        });
    }
};

// Система достижений
const MusicAchievements = {
    achievements: [],
    
    // Загрузить достижения из localStorage
    loadAchievements: function() {
        this.achievements = JSON.parse(localStorage.getItem('music_achievements') || '[]');
        return this.achievements;
    },
    
    // Проверить и выдать достижение
    checkAchievement: function(type, genre) {
        const achievements = this.loadAchievements();
        const achievementId = `${type}_${genre}`;
        
        if (!achievements.includes(achievementId)) {
            achievements.push(achievementId);
            localStorage.setItem('music_achievements', JSON.stringify(achievements));
            
            // Награда за достижение
            MusicCurrency.addCoins(50, `Достижение: ${this.getAchievementName(type)} в жанре ${genre}`);
            
            // Показать уведомление о достижении
            this.showAchievementNotification(type, genre);
            
            return true;
        }
        return false;
    },
    
    // Названия достижений
    getAchievementName: function(type) {
        const names = {
            'first_chat': 'Первый комментарий',
            'chat_5': 'Активный обсудитель (5 сообщений)',
            'chat_20': 'Эксперт обсуждений (20 сообщений)',
            'battle_win': 'Победитель батла',
            'battle_5': 'Ветеран батлов (5 побед)',
            'video_watch': 'Любитель обучения',
            'genre_expert': 'Эксперт жанра',
            'battle_vote': 'Активный голосующий'
        };
        return names[type] || 'Новое достижение';
    },
    
    // Показать уведомление о достижении
    showAchievementNotification: function(type, genre) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">
                <i class="fas fa-trophy"></i>
            </div>
            <div class="achievement-content">
                <h4>Новое достижение!</h4>
                <p>${this.getAchievementName(type)}</p>
                <small>+50 ♫</small>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
};

// Система батлов
const MusicBattles = {
    activeBattles: {},
    
    // Создать батл для жанра
    createBattle: function(genre) {
        const battleId = `battle_${genre}_${Date.now()}`;
        const battle = {
            id: battleId,
            genre: genre,
            created: new Date().toISOString(),
            endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 часа
            participants: [],
            tracks: {},
            votes: {},
            status: 'active'
        };
        
        this.activeBattles[battleId] = battle;
        this.saveBattles();
        
        return battle;
    },
    
    // Присоединиться к батлу
    joinBattle: function(battleId, userId) {
        const battle = this.activeBattles[battleId];
        if (battle && battle.status === 'active') {
            if (!battle.participants.includes(userId)) {
                battle.participants.push(userId);
                this.saveBattles();
                
                // Награда за участие
                MusicCurrency.addCoins(10, 'Участие в музыкальном батле');
                
                // Проверка достижения
                MusicAchievements.checkAchievement('battle_win', battle.genre);
                
                return true;
            }
        }
        return false;
    },
    
    // Добавить трек в батл
    addTrack: function(battleId, userId, trackName) {
        const battle = this.activeBattles[battleId];
        if (battle && battle.status === 'active') {
            if (!battle.tracks[userId]) {
                battle.tracks[userId] = {
                    name: trackName,
                    votes: 0,
                    voters: []
                };
                this.saveBattles();
                return true;
            }
        }
        return false;
    },
    
    // Голосовать в батле
    voteBattle: function(battleId, participantId, voterId) {
        const battle = this.activeBattles[battleId];
        if (battle && battle.status === 'active') {
            // Проверяем, голосовал ли уже этот пользователь
            if (!battle.votes[voterId]) {
                battle.votes[voterId] = participantId;
                
                // Увеличиваем голоса участнику
                if (battle.tracks[participantId]) {
                    battle.tracks[participantId].votes++;
                    battle.tracks[participantId].voters.push(voterId);
                }
                
                this.saveBattles();
                
                // Награда за голос
                MusicCurrency.addCoins(5, 'Голос в музыкальном батле');
                
                // Проверка достижения
                MusicAchievements.checkAchievement('battle_vote', battle.genre);
                
                return true;
            }
        }
        return false;
    },
    
    // Получить результаты батла
    getBattleResults: function(battleId) {
        const battle = this.activeBattles[battleId];
        if (!battle) return null;
        
        const participants = Object.keys(battle.tracks || {});
        const results = participants.map(userId => ({
            userId: userId,
            username: GenreChat.getUsername(userId),
            trackName: battle.tracks[userId].name,
            votes: battle.tracks[userId].votes
        }));
        
        // Сортируем по количеству голосов
        results.sort((a, b) => b.votes - a.votes);
        
        return {
            battle: battle,
            results: results,
            winner: results.length > 0 ? results[0] : null
        };
    },
    
    // Сохранить батлы
    saveBattles: function() {
        localStorage.setItem('music_battles', JSON.stringify(this.activeBattles));
    },
    
    // Загрузить батлы
    loadBattles: function() {
        this.activeBattles = JSON.parse(localStorage.getItem('music_battles') || '{}');
        return this.activeBattles;
    },
    
    // Получить активные батлы для жанра
    getGenreBattles: function(genre) {
        this.loadBattles();
        return Object.values(this.activeBattles).filter(battle => 
            battle.genre === genre && battle.status === 'active'
        );
    },
    
    // Завершить батл
    endBattle: function(battleId) {
        const battle = this.activeBattles[battleId];
        if (battle) {
            battle.status = 'ended';
            this.saveBattles();
            
            // Наградить победителя
            const results = this.getBattleResults(battleId);
            if (results && results.winner) {
                MusicCurrency.addCoins(100, `Победа в батле "${battleId}"`);
            }
            
            return results;
        }
        return null;
    }
};

// Система чата
const GenreChat = {
    messages: {},
    
    // Отправить сообщение
    sendMessage: function(genre, message, userId) {
        if (!message || message.trim() === '') return null;
        
        const chatId = `chat_${genre}`;
        const messages = this.getMessages(genre);
        
        const username = this.getUsername(userId);
        
        const newMessage = {
            id: Date.now(),
            userId: userId,
            username: username,
            message: message.trim(),
            timestamp: new Date().toISOString(),
            likes: 0,
            likedBy: []
        };
        
        messages.push(newMessage);
        this.messages[chatId] = messages;
        this.saveMessages(genre);
        
        // Награда за сообщение
        const userMessages = messages.filter(m => m.userId === userId).length;
        MusicCurrency.addCoins(3, 'Комментарий в обсуждении');
        
        // Проверка достижений
        if (userMessages === 1) {
            MusicAchievements.checkAchievement('first_chat', genre);
        } else if (userMessages === 5) {
            MusicAchievements.checkAchievement('chat_5', genre);
        } else if (userMessages === 20) {
            MusicAchievements.checkAchievement('chat_20', genre);
        }
        
        return newMessage;
    },
    
    // Получить сообщения жанра
    getMessages: function(genre) {
        const chatId = `chat_${genre}`;
        if (!this.messages[chatId]) {
            const saved = localStorage.getItem(chatId);
            this.messages[chatId] = saved ? JSON.parse(saved) : [];
        }
        return this.messages[chatId];
    },
    
    // Сохранить сообщения
    saveMessages: function(genre) {
        const chatId = `chat_${genre}`;
        localStorage.setItem(chatId, JSON.stringify(this.messages[chatId] || []));
    },
    
    // Лайкнуть сообщение
    likeMessage: function(genre, messageId, userId) {
        const messages = this.getMessages(genre);
        const messageIndex = messages.findIndex(m => m.id === messageId);
        
        if (messageIndex !== -1) {
            const message = messages[messageIndex];
            
            if (!message.likedBy.includes(userId)) {
                message.likes++;
                message.likedBy.push(userId);
                this.saveMessages(genre);
                
                // Награда за лайк
                MusicCurrency.addCoins(1, 'Лайк в обсуждении');
                
                return message.likes;
            }
        }
        return false;
    },
    
    // Получить имя пользователя
    getUsername: function(userId) {
        const user = JSON.parse(localStorage.getItem('melodymap_user') || '{}');
        return user.name || 'Анонимный слушатель';
    },
    
    // Получить цвет пользователя
    getUserColor: function(userId) {
        const colors = [
            '#5680E9', '#5AB9EA', '#84CEEB', '#8860D0',
            '#C1C8E4', '#FF6B6B', '#FF9A76', '#FFD166',
            '#6B8F71', '#A5668B', '#5D576B'
        ];
        
        // Генерируем цвет на основе userId
        let hash = 0;
        for (let i = 0; i < userId.length; i++) {
            hash = userId.charCodeAt(i) + ((hash << 5) - hash);
        }
        
        return colors[Math.abs(hash) % colors.length];
    }
};

// Магазин (что можно купить за мелодикоины)
const MusicShop = {
    items: [
        {
            id: 'exclusive_playlist',
            name: 'Эксклюзивный плейлист',
            description: 'Секретная подборка редких треков',
            price: 100,
            icon: 'fa-music',
            type: 'content',
            reward: 'playlist_1'
        },
        {
            id: 'artist_interview',
            name: 'Эксклюзивное интервью',
            description: 'Доступ к интервью с известным артистом',
            price: 200,
            icon: 'fa-microphone',
            type: 'content',
            reward: 'interview_1'
        },
        {
            id: 'genre_masterclass',
            name: 'Мастер-класс по жанру',
            description: 'Углубленное обучение от эксперта',
            price: 300,
            icon: 'fa-graduation-cap',
            type: 'education',
            reward: 'masterclass_1'
        },
        {
            id: 'custom_avatar',
            name: 'Эксклюзивный аватар',
            description: 'Особенная иконка профиля',
            price: 150,
            icon: 'fa-user-circle',
            type: 'cosmetic',
            reward: 'avatar_gold'
        },
        {
            id: 'chat_color',
            name: 'Цвет в чате',
            description: 'Выделяй свои сообщения цветом',
            price: 80,
            icon: 'fa-palette',
            type: 'cosmetic',
            reward: 'chat_color_premium'
        },
        {
            id: 'badge_expert',
            name: 'Значок эксперта',
            description: 'Покажи свой уровень знаний',
            price: 250,
            icon: 'fa-certificate',
            type: 'badge',
            reward: 'badge_expert'
        },
        {
            id: 'battle_boost',
            name: 'Усиление для батлов',
            description: '+50% голосов в следующем батле',
            price: 120,
            icon: 'fa-bolt',
            type: 'boost',
            reward: 'battle_boost_1'
        },
        {
            id: 'double_coins',
            name: 'Удвоение наград',
            description: 'Получай в 2 раза больше мелодикоинов на 1 час',
            price: 180,
            icon: 'fa-gem',
            type: 'boost',
            reward: 'double_coins_1h'
        }
    ],
    
    // Купить предмет
    buyItem: function(itemId, userId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) {
            console.error('Товар не найден:', itemId);
            return false;
        }
        
        const balance = MusicCurrency.getUserBalance();
        if (balance >= item.price) {
            // Вычесть стоимость
            MusicCurrency.addCoins(-item.price, `Покупка: ${item.name}`);
            
            // Добавить в инвентарь
            const success = this.addToInventory(userId, item);
            
            if (success) {
                // Показать уведомление
                this.showPurchaseNotification(item);
                return true;
            }
        } else {
            this.showInsufficientFunds(item.price - balance);
        }
        return false;
    },
    
    // Добавить в инвентарь
    addToInventory: function(userId, item) {
        try {
            const inventory = JSON.parse(localStorage.getItem('music_inventory') || '{}');
            if (!inventory[userId]) {
                inventory[userId] = [];
            }
            
            inventory[userId].push({
                itemId: item.id,
                name: item.name,
                description: item.description,
                reward: item.reward,
                purchased: new Date().toISOString(),
                used: false
            });
            
            localStorage.setItem('music_inventory', JSON.stringify(inventory));
            return true;
        } catch (error) {
            console.error('Ошибка при добавлении в инвентарь:', error);
            return false;
        }
    },
    
    // Показать уведомление о покупке
    showPurchaseNotification: function(item) {
        const notification = document.createElement('div');
        notification.className = 'shop-notification';
        notification.innerHTML = `
            <div class="shop-icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="shop-content">
                <h4>Покупка успешна!</h4>
                <p>Вы приобрели: ${item.name}</p>
                <small>${item.description}</small>
                <div class="item-unlocked">
                    <i class="fas fa-unlock"></i>
                    <span>Новый контент разблокирован!</span>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    },
    
    // Показать уведомление о недостатке средств
    showInsufficientFunds: function(needed) {
        const notification = document.createElement('div');
        notification.className = 'shop-notification error';
        notification.innerHTML = `
            <div class="shop-icon">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="shop-content">
                <h4>Недостаточно средств!</h4>
                <p>Вам нужно еще ${needed} ♫</p>
                <small>Зарабатывайте мелодикоины в обсуждениях и батлах</small>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },
    
    // Получить инвентарь пользователя
    getUserInventory: function(userId) {
        try {
            const inventory = JSON.parse(localStorage.getItem('music_inventory') || '{}');
            return inventory[userId] || [];
        } catch (error) {
            console.error('Ошибка при загрузке инвентаря:', error);
            return [];
        }
    },
    
    // Использовать предмет
    useItem: function(userId, itemIndex) {
        const inventory = this.getUserInventory(userId);
        if (inventory[itemIndex] && !inventory[itemIndex].used) {
            inventory[itemIndex].used = true;
            inventory[itemIndex].usedAt = new Date().toISOString();
            
            // Сохраняем обновленный инвентарь
            const allInventory = JSON.parse(localStorage.getItem('music_inventory') || '{}');
            allInventory[userId] = inventory;
            localStorage.setItem('music_inventory', JSON.stringify(allInventory));
            
            return inventory[itemIndex];
        }
        return null;
    }
};

// Глобальные функции для использования в HTML
window.showShop = function() {
    const shopSection = document.getElementById('shopSection');
    const battlesSection = document.querySelector('.battles-section');
    const discussionSection = document.querySelector('.discussion-section');
    
    if (shopSection) shopSection.style.display = 'block';
    if (battlesSection) battlesSection.style.display = 'none';
    if (discussionSection) discussionSection.style.display = 'none';
    
    // Загружаем товары
    const shopContainer = document.getElementById('shopItems');
    if (shopContainer) {
        const items = MusicShop.items;
        const balance = MusicCurrency.getUserBalance();
        
        shopContainer.innerHTML = items.map(item => `
            <div class="shop-item">
                <div class="item-icon">
                    <i class="fas ${item.icon}"></i>
                </div>
                <h3 class="item-name">${item.name}</h3>
                <p class="item-description">${item.description}</p>
                <div class="item-price">${item.price} ♫</div>
                <button class="btn ${balance >= item.price ? 'btn-primary' : 'btn-disabled'}" 
                        onclick="buyItem('${item.id}')" 
                        ${balance < item.price ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i> ${balance >= item.price ? 'Купить' : 'Недостаточно ♫'}
                </button>
            </div>
        `).join('');
    }
    
    // Прокручиваем к магазину
    if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
    }
};

window.buyItem = function(itemId) {
    const userId = JSON.parse(localStorage.getItem('melodymap_user') || '{}').id;
    const success = MusicShop.buyItem(itemId, userId);
    
    if (success) {
        // Обновляем баланс и магазин
        MusicCurrency.updateBalanceDisplay();
        showShop(); // Перезагружаем магазин
    }
};

window.showAchievements = function() {
    const achievements = MusicAchievements.loadAchievements();
    const urlParams = new URLSearchParams(window.location.search);
    const genre = urlParams.get('genre') || 'general';
    
    let message = `🎖️ Ваши достижения:\n\n`;
    
    if (achievements.length > 0) {
        const genreAchievements = achievements.filter(a => a.includes(genre));
        const otherAchievements = achievements.filter(a => !a.includes(genre));
        
        if (genreAchievements.length > 0) {
            message += `В текущем жанре (${genre}):\n`;
            genreAchievements.forEach((achievement, index) => {
                const type = achievement.split('_')[0];
                const name = MusicAchievements.getAchievementName(type);
                message += `${index + 1}. 🏆 ${name}\n`;
            });
            message += '\n';
        }
        
        if (otherAchievements.length > 0) {
            message += `Другие достижения:\n`;
            otherAchievements.forEach((achievement, index) => {
                const type = achievement.split('_')[0];
                const name = MusicAchievements.getAchievementName(type);
                message += `• ${name}\n`;
            });
        }
    } else {
        message += 'Пока нет достижений.\n';
    }
    
    message += `\nВсего достижений: ${achievements.length}`;
    message += '\n\n🎯 Как получить достижения:';
    message += '\n• Комментируйте (+3 ♫ за сообщение)';
    message += '\n• Участвуйте в батлах (+10 ♫ за участие)';
    message += '\n• Побеждайте в батлах (+100 ♫ за победу)';
    message += '\n• Лайкайте сообщения (+1 ♫ за лайк)';
    message += '\n• Приглашайте друзей';
    
    alert(message);
};

window.showDiscussion = function() {
    const shopSection = document.getElementById('shopSection');
    const battlesSection = document.querySelector('.battles-section');
    const discussionSection = document.querySelector('.discussion-section');
    
    if (shopSection) shopSection.style.display = 'none';
    if (battlesSection) battlesSection.style.display = 'block';
    if (discussionSection) discussionSection.style.display = 'block';
    
    // Прокручиваем к обсуждениям
    if (discussionSection) {
        discussionSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Инициализируем пользователя и валюту
    MusicCurrency.init();
    
    // Загружаем достижения и батлы
    MusicAchievements.loadAchievements();
    MusicBattles.loadBattles();
    
    // Добавляем обработчик Enter в чате
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.onclick = function(event) {
        const modal = document.getElementById('battleModal');
        if (event.target === modal) {
            closeBattleModal();
        }
    };
    
    // Проверяем и завершаем старые батлы
    checkAndEndOldBattles();
});

// Проверка и завершение старых батлов
function checkAndEndOldBattles() {
    MusicBattles.loadBattles();
    const now = new Date();
    
    Object.values(MusicBattles.activeBattles).forEach(battle => {
        if (battle.status === 'active' && new Date(battle.endTime) < now) {
            MusicBattles.endBattle(battle.id);
        }
    });
}