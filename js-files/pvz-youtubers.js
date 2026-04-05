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
