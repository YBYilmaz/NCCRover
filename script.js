// 1. Responsive navigation
function setupNavigation() {
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('#nav');
    const dropdowns = Array.from(nav.querySelectorAll('.subteam-menu'));
    if (!menu || !nav) return;
    document.documentElement.classList.add('js');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        menu.setAttribute('aria-expanded', String(open));
        if (!open) dropdowns.forEach(dropdown => dropdown.open = false);
    }

    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const openDropdown = dropdowns.slice().reverse().find(dropdown => dropdown.open);
        if (openDropdown) {
            openDropdown.open = false;
            openDropdown.querySelector('summary').focus();
        } else if (nav.classList.contains('open')) {
            setMenu(false);
            menu.focus();
        }
    });
    document.addEventListener('click', event => {
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(event.target)) dropdown.open = false;
        });
    });
}

// 2. Automatically update the copyright year.
function updateYear() {
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
}

// 3. Reveal elements as they enter the viewport.

 // 3. Reveal elements when scrolling
function setupReveal() {
    if (!('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    document.documentElement.classList.add('animate');

    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
}

// 4. Initialize after HTML is parsed (script uses defer).
setupNavigation();
updateYear();
setupReveal();
