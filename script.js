// Definición de los Killers
const killers = [
    { id: 'trapper', name: 'The Trapper', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Trapper' },
    { id: 'wraith', name: 'The Wraith', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Wraith' },
    { id: 'hillbilly', name: 'The Hillbilly', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Hillbilly' },
    { id: 'nurse', name: 'The Nurse', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Nurse' },
    { id: 'shape', name: 'The Shape', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Shape' },
    { id: 'hag', name: 'The Hag', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Hag' },
    { id: 'doctor', name: 'The Doctor', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Doctor' },
    { id: 'cannibal', name: 'The Cannibal', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Cannibal' },
    { id: 'huntress', name: 'The Huntress', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Huntress' },
    { id: 'nightmare', name: 'The Nightmare', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Nightmare' },
    { id: 'pig', name: 'The Pig', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Pig' },
    { id: 'clown', name: 'The Clown', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Clown' },
    { id: 'spirit', name: 'The Spirit', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Spirit' },
    { id: 'legion', name: 'The Legion', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Legion' },
    { id: 'plague', name: 'The Plague', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Plague' },
    { id: 'ghostface', name: 'The Ghost Face', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Ghost+Face' },
    { id: 'demogorgon', name: 'The Demogorgon', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Demogorgon' },
    { id: 'oni', name: 'The Oni', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Oni' },
    { id: 'deathslinger', name: 'The Deathslinger', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Deathslinger' },
    { id: 'executioner', name: 'The Executioner', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Executioner' },
    { id: 'blight', name: 'The Blight', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Blight' },
    { id: 'twins', name: 'The Twins', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Twins' },
    { id: 'trickster', name: 'The Trickster', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Trickster' },
    { id: 'nemesis', name: 'The Nemesis', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Nemesis' },
    { id: 'artist', name: 'The Artist', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Artist' },
    { id: 'onryo', name: 'The Onryo', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Onryo' },
    { id: 'dredge', name: 'The Dredge', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Dredge' },
    { id: 'mastermind', name: 'The Mastermind', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Mastermind' },
    { id: 'knight', name: 'The Knight', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Knight' },
    { id: 'skull_merchant', name: 'The Skull Merchant', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Skull+Merchant' },
    { id: 'singularity', name: 'The Singularity', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Singularity' },
    { id: 'xenomorph', name: 'The Xenomorph', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Xenomorph' },
    { id: 'good_guy', name: 'The Good Guy', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Good+Guy' },
    { id: 'unknown', name: 'The Unknown', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Unknown' },
    { id: 'lich', name: 'The Lich', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Lich' },
    { id: 'dark_lord', name: 'The Dark Lord', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Dark+Lord' },
    { id: 'houndmaster', name: 'The Houndmaster', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Houndmaster' },
    { id: 'ghoul', name: 'The Ghoul', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Ghoul' },
    { id: 'animatronic', name: 'The Animatronic', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Animatronic' },
    { id: 'krasue', name: 'The Krasue', image: 'https://placehold.co/400x500/1a1a1a/e0e0e0?text=The+Krasue' }
];

// Estado por defecto
const defaultStats = {
    matches: 0,
    wins: 0,
    losses: 0,
    kills: 0
};

let statsData = {};

function loadData() {
    const storedData = localStorage.getItem('dbd_killer_book_data_v2');
    if (storedData) {
        statsData = JSON.parse(storedData);
    }
    killers.forEach(killer => {
        if (!statsData[killer.id]) {
            statsData[killer.id] = { ...defaultStats };
        }
    });
}

function saveData() {
    localStorage.setItem('dbd_killer_book_data_v2', JSON.stringify(statsData));
}

// Inicialización de la UI
function initBook() {
    const bookContainer = document.getElementById('book-pages');
    bookContainer.innerHTML = ''; // Limpiar

    killers.forEach((killer, index) => {
        // Crear elemento de página
        const page = document.createElement('div');
        page.className = 'page';
        page.style.zIndex = killers.length - index; // Las primeras páginas arriba
        page.dataset.index = index;

        // Contenido de la página (Front)
        const front = document.createElement('div');
        front.className = 'page-front';

        front.innerHTML = `
            <div class="page-content">
                <header>
                    <h2>${killer.name}</h2>
                    <span class="page-number">${index + 1}</span>
                </header>
                <div class="image-container">
                    <img src="${killer.image}" alt="${killer.name}">
                </div>
                <div class="stats-grid" id="stats-${killer.id}">
                    <!-- Stats injected here -->
                </div>
                <div class="page-footer">
                    <button class="nav-btn prev-btn" ${index === 0 ? 'disabled' : ''}>Anterior</button>
                    <button class="reset-btn" onclick="resetKiller('${killer.id}')">Reset</button>
                    <button class="nav-btn next-btn" ${index === killers.length - 1 ? 'disabled' : ''}>Siguiente</button>
                </div>
            </div>
        `;

        // Contenido de la página (Back) - Para efecto visual al voltear
        const back = document.createElement('div');
        back.className = 'page-back';
        back.innerHTML = `<div class="page-content back-content"></div>`; // Vacío o decoración

        page.appendChild(front);
        page.appendChild(back);
        bookContainer.appendChild(page);

        renderStats(killer.id, front.querySelector('.stats-grid'));
    });

    setupNavigation();
}

function renderStats(killerId, container) {
    container.innerHTML = '';
    const stats = statsData[killerId];
    const statLabels = {
        matches: 'Partidas',
        wins: 'Wins',
        losses: 'Losses',
        kills: 'Kills'
    };

    Object.keys(defaultStats).forEach(key => {
        const box = document.createElement('div');
        box.className = 'stat-box';

        box.innerHTML = `
            <label>${statLabels[key]}</label>
            <div class="controls">
                <button class="ctrl-btn minus">-</button>
                <span class="value">${stats[key]}</span>
                <button class="ctrl-btn plus">+</button>
            </div>
        `;

        // Event Listeners
        box.querySelector('.minus').addEventListener('click', () => updateStat(killerId, key, -1));
        box.querySelector('.plus').addEventListener('click', () => updateStat(killerId, key, 1));

        container.appendChild(box);
    });
}

function updateStat(killerId, statKey, delta) {
    const currentVal = statsData[killerId][statKey];
    const newVal = currentVal + delta;
    if (newVal < 0) return;

    statsData[killerId][statKey] = newVal;
    saveData();

    // Actualizar solo el valor en el DOM para no recargar todo
    const statsContainer = document.getElementById(`stats-${killerId}`);
    if (statsContainer) {
        const statLabels = {
            matches: 'Partidas',
            wins: 'Wins',
            losses: 'Losses',
            kills: 'Kills'
        };
        const labelText = statLabels[statKey];
        const statBox = Array.from(statsContainer.querySelectorAll('.stat-box')).find(box => box.textContent.includes(labelText));

        if(statBox) {
            statBox.querySelector('.value').textContent = newVal;
        }
    }
}

function resetKiller(killerId) {
    if (confirm('¿Resetear estadísticas?')) {
        statsData[killerId] = { ...defaultStats };
        saveData();
        const statsContainer = document.getElementById(`stats-${killerId}`);
        if (statsContainer) {
            renderStats(killerId, statsContainer);
        }
    }
}

function setupNavigation() {
    const pages = document.querySelectorAll('.page');

    pages.forEach((page, index) => {
        const nextBtn = page.querySelector('.next-btn');
        const prevBtn = page.querySelector('.prev-btn');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                page.classList.add('flipped');
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                // Para volver, necesitamos quitar 'flipped' de la página ANTERIOR (que es la que está visible actualmente a la izquierda en un libro real,
                // pero en este stack simple, 'flipped' mueve la página actual a la izquierda).
                // Si estoy en la página 2 (índice 1) y doy anterior, quiero que la página 1 (índice 0) que está flipped, deje de estarlo.
                // PERO, mi diseño actual pone la página actual visible.

                // Lógica de stack:
                // Todas las páginas están apiladas.
                // Al dar Next, la página actual rota -180deg (se va a la izquierda/abajo).
                // Al dar Prev, la página ANTERIOR (que debería estar flipped) rota a 0deg.

                // Espera, mi botón "Anterior" está en la página actual.
                // Si estoy viendo la página 2, la página 1 ya fue "flipped".
                // El botón anterior de la página 2 debería des-flippear la página 1.
                // NO, eso ocultaría la página 2 debajo de la 1. Correcto.

                if (index > 0) {
                     pages[index - 1].classList.remove('flipped');
                }
            });
        }

        // Corrección de lógica de botones:
        // El botón "Siguiente" en Pagina 1 hace flip a Pagina 1 (revelando Pagina 2).
        // El botón "Anterior" en Pagina 2 hace un-flip a Pagina 1 (cubriendo Pagina 2).

        if (prevBtn) {
             // Sobrescribir listener anterior para ser preciso
             prevBtn.onclick = (e) => {
                 e.stopPropagation(); // Evitar problemas
                 if (index > 0) {
                     pages[index - 1].classList.remove('flipped');
                 }
             };
        }
    });
}

// Inicializar
loadData();
initBook();
