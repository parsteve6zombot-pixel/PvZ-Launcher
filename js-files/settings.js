// Кнопка вернуться назад
document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.querySelector('.btn-go-back');
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (document.referrer && window.history.length > 1) {
                window.history.back();
            } else {
                window.location.replace('index.html'); 
            }
        });
    }
});






// Функция темы
const themeRadios = document.querySelectorAll('input[name="theme"]');
const body = document.body;

function applyTheme(themeName) {
    body.classList.remove('dark-theme', 'light-theme');
    let themeToApply = themeName;
    if (themeName === 'default') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        themeToApply = prefersDark ? 'dark' : 'light';
    }
    
    if (themeToApply === 'dark') {
        body.classList.add('dark-theme');
    } else if (themeToApply === 'light') {
        body.classList.add('light-theme');
    }
}
const savedTheme = localStorage.getItem('selected-theme') || 'default';
applyTheme(savedTheme);

document.querySelector(`input[value="${savedTheme}"]`)?.setAttribute('checked', true);

themeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const selectedValue = e.target.value;
        applyTheme(selectedValue);
        localStorage.setItem('selected-theme', selectedValue);
    });
});







// Функция языка
const langRadios = document.querySelectorAll('input[name="lang"]');

function getCurrentLang() {
    const savedLang = localStorage.getItem('selected-lang');
    if (savedLang) return savedLang;
    const browserLang = (navigator.language || navigator.userLanguage).substring(0, 2).toLowerCase();
    return browserLang === 'ru' ? 'ru' : 'en';
}

const targetLang = getCurrentLang();
const currentPage = window.location.pathname;
if (targetLang === 'ru' && !currentPage.includes('settings-Ru')) {
    window.location.replace('settings-Ru.html'); 
} else if (targetLang === 'en' && !currentPage.includes('settings-Eng')) {
    window.location.replace('settings-Eng.html');
}
const currentInput = document.querySelector(`input[name="lang"][value="${targetLang}"]`);
if (currentInput) currentInput.checked = true;

langRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const selected = e.target.value;
        localStorage.setItem('selected-lang', selected);
        if (selected === 'ru') {
            window.location.replace('settings-Ru.html');
        } else {
            window.location.replace('settings-Eng.html');
        }
    });
});





// Окно регистрации (для смены аватарки)
const modalReg = document.getElementById('windowRegistrationOrLogin');
const hintReg = modalReg?.querySelector('.cursor-closed-window-registration');
const contentReg = modalReg?.querySelectorAll('.div-btn-closed, .div-txt-and-btn');
const allRegLinks = document.querySelectorAll('.link');

allRegLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        if (modalReg) {
            modalReg.style.display = 'flex';
            setTimeout(() => modalReg.classList.add('active'), 10);
        }
    });
});

function closeWindowRegistrationOrLogin() {
    if (modalReg) {
        modalReg.classList.remove('active');
        modalReg.style.display = 'none';
    }
}

contentReg?.forEach(block => {
    block.addEventListener('mouseenter', () => hintReg?.classList.add('cursor-hidden-reg'));
    block.addEventListener('mouseleave', () => hintReg?.classList.remove('cursor-hidden-reg'));
});

modalReg?.addEventListener('click', (e) => { 
    if (e.target === modalReg) closeWindowRegistrationOrLogin(); 
});




// Окно регистрации (для цветового круга и сам цветовой круг)
const wheel = document.getElementById('wheel');
const cursor = document.getElementById('cursor');
let returnTimer; 

const CENTER_X = 50;
const CENTER_Y = 50;

function startLoadingAndReload(event) {
    clearTimeout(returnTimer);
    const rect = wheel.getBoundingClientRect();
    const radius = 50;

    function move(e) {
        cursor.style.transition = 'none';
        let x = (e.clientX || e.touches.clientX) - rect.left - 60;
        let y = (e.clientY || e.touches.clientY) - rect.top - 60;

        const distance = Math.sqrt(x * x + y * y);
        if (distance > radius) {
            const angle = Math.atan2(y, x);
            x = Math.cos(angle) * radius;
            y = Math.sin(angle) * radius;
        }

        cursor.style.left = (x + 60 - 10) + 'px';
        cursor.style.top = (y + 60 - 10) + 'px';
    }

    const stopMove = () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', stopMove);
        returnTimer = setTimeout(() => {
            cursor.style.transition = 'left 0.4s ease-out, top 0.4s ease-out';
            cursor.style.left = CENTER_X + 'px';
            cursor.style.top = CENTER_Y + 'px';
            
            localStorage.removeItem('wheel-pos');
        }, 1);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stopMove);
    move(event);
}





// Окно регистрации (для инпутов)
const inputsReg = document.querySelectorAll('.input-nickname, .input-description');
const authModal = document.querySelector('.window-menu-account-registration-or-login'); 

inputsReg.forEach(input => {
    // 1. ЗАПРЕТ ВСТАВКИ
    input.addEventListener('paste', function(e) {
        e.preventDefault(); // Блокирует вставку полностью
    });

    // 2. ЛОГИКА СТИРАНИЯ И ОТКРЫТИЯ ОКНА
    input.addEventListener('input', function() {
        if (this.value.length > 0) {
            const element = this;
            
            element.blur();
            element.readOnly = true;

            const interval = setInterval(() => {
                if (element.value.length > 0) {
                    element.value = element.value.slice(0, -1);
                } else {
                    clearInterval(interval);
                    element.readOnly = false;

                    if (authModal) {
                        authModal.style.display = 'flex';
                        if (document.activeElement) {
                            document.activeElement.blur();
                        }
                        setTimeout(() => {
                            authModal.classList.add('active');
                        }, 10);
                    }
                }
            }, 30);
        }
    });
});







// Окно сброса настроек
const modalWindow = document.getElementById('windowModal');
const hint = document.getElementById('cursorHint');
const btnResetSettings = document.querySelector('.btn-reset-settings');
const contentFlex = document.querySelectorAll('.window-menu-reset-settings .div-btn-closed, .window-menu-reset-settings .div-txt-and-btn');
function showModal() {
    modalWindow.style.display = 'flex';
    setTimeout(() => {
        modalWindow.classList.add('active');
    }, 1);
}
function closeModal() {
    modalWindow.classList.remove('active');
    setTimeout(() => {
        modalWindow.style.display = 'none';
    }, 1); 
}






// Кнопка сброса настроек
if (btnResetSettings) {
    btnResetSettings.addEventListener('click', () => {
        localStorage.removeItem('selected-theme');
        localStorage.removeItem('selected-lang');
        const browserLang = (navigator.language || navigator.userLanguage).substring(0, 2).toLowerCase();
        const targetFile = (browserLang === 'ru') ? 'settings-Ru.html' : 'settings-Eng.html';
        window.location.replace(targetFile);
    });
}
contentFlex.forEach(block => {
    block.addEventListener('mouseenter', () => {
        hint.classList.add('cursor-hidden');
    });
    block.addEventListener('mouseleave', () => {
        hint.classList.remove('cursor-hidden');
    });
});
modalWindow.addEventListener('click', (e) => {
    if (e.target === modalWindow) {
        closeModal();
    }
});

