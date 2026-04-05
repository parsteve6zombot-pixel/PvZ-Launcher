const toggleButtons = document.querySelectorAll('.hide-show-password');

function updateButtonPosition(button) {
    const input = button.previousElementSibling;
    const rect = input.getBoundingClientRect();
    button.style.position = 'absolute'; // на всякий случай
    button.style.top = `${input.offsetTop + input.offsetHeight / 2 - button.offsetHeight / 2}px`;
    button.style.left = `${input.offsetLeft + input.offsetWidth - button.offsetWidth - 5}px`; // 5px отступ справа
}

toggleButtons.forEach(button => {
    // начальное позиционирование
    updateButtonPosition(button);

    // переключение типа input и изменение иконки
    button.addEventListener('click', function () {
        const input = this.previousElementSibling;
        const img = this.querySelector('img');

        if (input.type === "password") {
            input.type = "text";
            img.src = "/image-files/hide-eye.svg";
        } else {
            input.type = "password";
            img.src = "/image-files/show-eye.svg";
        }

        updateButtonPosition(button);
    });

    // двигаем при изменении размеров окна
    window.addEventListener('resize', () => updateButtonPosition(button));
});

// функция для показа предупреждений
function showWarning(message, input) {
    const oldWarning = input.parentElement.querySelector('.warning-message');
    if (oldWarning) oldWarning.remove();

    const warning = document.createElement('div');
    warning.textContent = message;
    warning.classList.add('warning-message');
    warning.style.color = '#ff4d4d';
    warning.style.fontSize = '13px';
    warning.style.marginTop = '5px';
    input.parentElement.appendChild(warning);

    setTimeout(() => {
        warning.remove();
    }, 900);
}

// запрет копирования/вставки/вырезания в полях пароля
const passwordInputs = document.querySelectorAll('.input-password');
passwordInputs.forEach(input => {

    input.addEventListener('paste', e => {
        e.preventDefault();
        showWarning('Вставка запрещена', input);
    });

    input.addEventListener('copy', e => {
        e.preventDefault();
        showWarning('Копирование запрещено', input);
    });

    input.addEventListener('cut', e => {
        e.preventDefault();
        showWarning('Вырезание запрещено', input);
    });

    // обновляем позицию кнопки, если размер input изменится
    input.addEventListener('input', () => {
        const button = input.nextElementSibling;
        if (button && button.classList.contains('hide-show-password')) {
            updateButtonPosition(button);
        }
    });
});
// Поворот стрелки
function delayedOpen(menu, arrow) {
    arrow.style.transform = 'rotate(180deg)';
    setTimeout(() => {
        menu.classList.add('show');
    }, 180);
}
function closeMenu(menu, arrow) {
    menu.classList.remove('show');
    arrow.style.transform = 'rotate(0deg)';
}

// Меню тем
function toggleThemeMenu() {
    const themeMenu = document.getElementById('themeMenu');
    const themeArrow = document.getElementById('themeArrow');
    if (themeMenu.classList.contains('show')) {
        closeMenu(themeMenu, themeArrow);
    } else {
        delayedOpen(themeMenu, themeArrow);
    }
}
function setTheme(themeHtml) {
    const currentThemeDisplay = document.getElementById('current-theme');
    currentThemeDisplay.innerHTML = themeHtml;
    const selectedText = currentThemeDisplay.textContent.trim();
    document.querySelectorAll('.theme-option').forEach(btn => {
        const isMatch = btn.textContent.trim() === selectedText;
        btn.classList.toggle('active', isMatch);
    });
    closeMenu(document.getElementById('themeMenu'), document.getElementById('themeArrow'));
}

// Меню языков
function toggleLangMenu() {
    const langMenu = document.getElementById('langMenu');
    const langArrow = document.getElementById('langArrow') || document.getElementById('flippingImageLang');
    if (langMenu.classList.contains('show')) {
        closeMenu(langMenu, langArrow);
    } else {
        delayedOpen(langMenu, langArrow);
    }
}
function setLang(langText) {
    const currentLangDisplay = document.getElementById('current-lang');
    currentLangDisplay.textContent = langText;
    document.querySelectorAll('.lang-option').forEach(btn => {
        const isMatch = btn.textContent.trim() === langText.trim();
        btn.classList.toggle('active', isMatch);
    });
    const arrow = document.getElementById('langArrow') || document.getElementById('flippingImageLang');
    closeMenu(document.getElementById('langMenu'), arrow);
}

// Закрытие меню
window.onclick = (e) => {
    if (!e.target.closest('.theme-wrapper')) {
        const m = document.getElementById('themeMenu');
        const a = document.getElementById('themeArrow');
        if (m && m.classList.contains('show')) closeMenu(m, a);
    }
    if (!e.target.closest('.language-wrapper')) {
        const m = document.getElementById('langMenu');
        const a = document.getElementById('langArrow') || document.getElementById('flippingImageLang');
        if (m && m.classList.contains('show')) closeMenu(m, a);
    }
};