const count = document.querySelector('#star-count');

async function updateStars() {
    const cacheKey = 'tsacdop:stars';
    const show = (stars, date) => {
        count.textContent = stars.toLocaleString('en-US');
        count.parentElement.title = 'GitHub stars as of ' + new Date(date).toLocaleDateString();
    };

    try {
        const saved = JSON.parse(localStorage.getItem(cacheKey));
        if (Number.isSafeInteger(saved?.stars) && saved.stars >= 0 && saved.date > 0) {
            show(saved.stars, saved.date);
            if (Date.now() - saved.date < 3600000) return;
        }
    } catch {
        // Storage can be unavailable in private browsing.
    }

    try {
        const response = await fetch('https://api.github.com/repos/tsacdop/tsacdop');
        if (!response.ok) return;
        const { stargazers_count: stars } = await response.json();
        if (!Number.isSafeInteger(stars) || stars < 0) return;
        const date = Date.now();
        show(stars, date);
        localStorage.setItem(cacheKey, JSON.stringify({ stars, date }));
    } catch {
        // Keep the last known count and its date if GitHub is unreachable.
    }
}

function initNavigation() {
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('#nav');
    menu.hidden = false;

    function toggle(open) {
        menu.setAttribute('aria-expanded', open);
        menu.querySelector('use').setAttribute('href', 'assets/icons.svg#' + (open ? 'close' : 'menu'));
        nav.classList.toggle('open', open);
    }

    menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
    document.addEventListener('click', event => {
        if (!menu.contains(event.target) && nav.classList.contains('open')) toggle(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            toggle(false);
            menu.focus();
        }
    });

    const links = nav.querySelectorAll('a');
    const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
            const link = nav.querySelector('a[href="#' + target.id + '"]');
            if (isIntersecting) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }, { rootMargin: '-18% 0px -65%' });
    links.forEach(link => observer.observe(document.querySelector(link.hash)));
}

// Two sets of curves meet behind the phone, with a shared color gradient.
function drawWaves() {
    const group = document.querySelector('.waves g');
    for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M0 ${290 - t * 56}
            C140 ${320 - t * 260} 200 ${-40 + t * 530} 367 ${242 + t * 38}
            S564 ${452 - t * 402} 730 ${215 - t * 58}
            S885 ${55 + t * 350} 990 ${117 + t * 238}`);
        group.append(path);
    }
}

updateStars();
initNavigation();
drawWaves();
