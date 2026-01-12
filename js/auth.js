// auth.js - Обработка форм авторизации

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация
    initAccountTypeSelection();
    initPasswordStrength();
    initPasswordToggle();
    initFormValidation();
});

// 1. Выбор типа аккаунта
function initAccountTypeSelection() {
    const accountTypes = document.querySelectorAll('.account-type');
    const accountTypeInput = document.getElementById('accountType');
    
    accountTypes.forEach(type => {
        type.addEventListener('click', function() {
            // Убираем выделение со всех
            accountTypes.forEach(t => t.classList.remove('selected'));
            
            // Выделяем текущий
            this.classList.add('selected');
            
            // Записываем значение
            const selectedType = this.dataset.type;
            accountTypeInput.value = selectedType;
        });
    });
    
    // Выбираем первый по умолчанию
    if (accountTypes.length > 0) {
        accountTypes[0].classList.add('selected');
    }
}

// 2. Отображение/скрытие пароля
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// 3. Проверка сложности пароля
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text span');
    
    if (!passwordInput) return;
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        
        // Обновляем полоску
        strengthBar.style.width = strength.percentage + '%';
        strengthBar.style.backgroundColor = strength.color;
        
        // Обновляем текст
        strengthText.textContent = strength.text;
        strengthText.style.color = strength.color;
    });
}

function calculatePasswordStrength(password) {
    let score = 0;
    
    // Длина пароля
    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 15;
    
    // Разнообразие символов
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^A-Za-z0-9]/.test(password)) score += 10;
    
    // Определяем уровень
    if (score >= 70) {
        return { percentage: 100, color: '#4CAF50', text: 'сильный' };
    } else if (score >= 40) {
        return { percentage: 70, color: '#FFA726', text: 'средний' };
    } else {
        return { percentage: 40, color: '#ff6b6b', text: 'слабый' };
    }
}

// 4. Валидация формы
function initFormValidation() {
    const form = document.getElementById('registerForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Форма валидна - отправляем данные
            submitRegistration();
        }
    });
    
    // Валидация в реальном времени
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
    
    // Валидация подтверждения пароля
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (password && confirmPassword) {
        confirmPassword.addEventListener('input', function() {
            if (password.value !== this.value) {
                this.classList.add('error');
                showFieldError(this, 'Пароли не совпадают');
            } else {
                this.classList.remove('error');
                clearFieldError(this);
            }
        });
    }
}

function validateForm() {
    let isValid = true;
    const form = document.getElementById('registerForm');
    
    // Проверка обязательных полей
    const requiredFields = form.querySelectorAll('input[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Проверка паролей
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
        confirmPassword.classList.add('error');
        showFieldError(confirmPassword, 'Пароли не совпадают');
        isValid = false;
    }
    
    // Проверка согласия с условиями
    const terms = document.getElementById('terms');
    if (terms && !terms.checked) {
        showFormError('Необходимо согласиться с условиями использования');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Очищаем предыдущие ошибки
    field.classList.remove('error');
    clearFieldError(field);
    
    // Проверка на заполненность
    if (!value) {
        isValid = false;
        errorMessage = 'Это поле обязательно для заполнения';
    }
    
    // Специфические проверки
    switch (field.id) {
        case 'username':
            if (value.length < 3 || value.length > 20) {
                isValid = false;
                errorMessage = 'Имя пользователя должно быть от 3 до 20 символов';
            } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
                isValid = false;
                errorMessage = 'Можно использовать только буквы, цифры и нижнее подчёркивание';
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный email адрес';
            }
            break;
            
        case 'password':
            if (value.length < 8) {
                isValid = false;
                errorMessage = 'Пароль должен быть не менее 8 символов';
            }
            break;
    }
    
    if (!isValid) {
        field.classList.add('error');
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    // Удаляем старую ошибку
    const oldError = field.parentElement.querySelector('.field-error');
    if (oldError) oldError.remove();
    
    // Создаём новую
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#ff6b6b';
    errorElement.style.fontSize = '0.85rem';
    errorElement.style.marginTop = '5px';
    
    field.parentElement.appendChild(errorElement);
}

function clearFieldError(field) {
    const error = field.parentElement.querySelector('.field-error');
    if (error) error.remove();
}

function showFormError(message) {
    // Создаём или обновляем общую ошибку формы
    let errorContainer = document.querySelector('.form-error');
    
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.className = 'form-error';
        errorContainer.style.backgroundColor = '#ffebee';
        errorContainer.style.color = '#c62828';
        errorContainer.style.padding = '15px';
        errorContainer.style.borderRadius = '10px';
        errorContainer.style.marginBottom = '20px';
        errorContainer.style.border = '1px solid #ffcdd2';
        
        const form = document.getElementById('registerForm');
        form.insertBefore(errorContainer, form.firstChild);
    }
    
    errorContainer.textContent = message;
    
    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
        errorContainer.remove();
    }, 5000);
}

// 5. Отправка данных регистрации
function submitRegistration() {
    const form = document.getElementById('registerForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Добавляем выбранные жанры
    const genreSelect = document.getElementById('musicPreferences');
    if (genreSelect) {
        data.musicPreferences = Array.from(genreSelect.selectedOptions).map(opt => opt.value);
    }
    
    // Показываем загрузку
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Регистрация...';
    submitButton.disabled = true;
    
    // Имитация отправки на сервер (в реальном проекте здесь будет fetch/axios)
    setTimeout(() => {
        // Сохраняем в localStorage (для демо)
        const users = JSON.parse(localStorage.getItem('melodymap_users') || '[]');
        const userExists = users.some(user => user.email === data.email || user.username === data.username);
        
        if (userExists) {
            showFormError('Пользователь с таким email или именем уже существует');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            return;
        }
        
        // Добавляем нового пользователя
        const newUser = {
            id: Date.now(),
            ...data,
            createdAt: new Date().toISOString(),
            points: 0,
            badges: [],
            playlists: []
        };
        
        users.push(newUser);
        localStorage.setItem('melodymap_users', JSON.stringify(users));
        localStorage.setItem('melodymap_current_user', JSON.stringify(newUser));
        
        // Показываем успешную регистрацию
        showSuccessModal();
        
        // Сбрасываем форму
        form.reset();
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
    }, 1500); // Имитация задержки сети
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.add('active');
        
        // Закрытие по клику вне модалки
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                modal.classList.remove('active');
            }
        });
    }
}

// 6. Проверка уникальности username в реальном времени
function initUsernameCheck() {
    const usernameInput = document.getElementById('username');
    if (!usernameInput) return;
    
    let timeout;
    usernameInput.addEventListener('input', function() {
        clearTimeout(timeout);
        
        timeout = setTimeout(() => {
            const username = this.value.trim();
            if (username.length >= 3) {
                checkUsernameAvailability(username);
            }
        }, 500);
    });
}

function checkUsernameAvailability(username) {
    const users = JSON.parse(localStorage.getItem('melodymap_users') || '[]');
    const isTaken = users.some(user => user.username === username);
    
    if (isTaken) {
        showFieldError(usernameInput, 'Это имя пользователя уже занято');
        usernameInput.classList.add('error');
    }
}

// Добавьте эти стили в конец forms.css
const additionalStyles = `
.field-error {
    color: #ff6b6b;
    font-size: 0.85rem;
    margin-top: 5px;
}

.form-error {
    background-color: #ffebee;
    color: #c62828;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 20px;
    border: 1px solid #ffcdd2;
}
`;

// Добавляем стили динамически
const style = document.createElement('style');
style.textContent = additionalStyles;
document.head.appendChild(style);

