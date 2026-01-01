// Definición de los Killers
const killers = [
    { id: 'trapper', name: 'The Trapper', image: 'https://placehold.co/400x300/333/FFF?text=The+Trapper' },
    { id: 'wraith', name: 'The Wraith', image: 'https://placehold.co/400x300/333/FFF?text=The+Wraith' },
    { id: 'hillbilly', name: 'The Hillbilly', image: 'https://placehold.co/400x300/333/FFF?text=The+Hillbilly' },
    { id: 'nurse', name: 'The Nurse', image: 'https://placehold.co/400x300/333/FFF?text=The+Nurse' },
    { id: 'huntress', name: 'The Huntress', image: 'https://placehold.co/400x300/333/FFF?text=The+Huntress' },
    { id: 'shape', name: 'The Shape (Myers)', image: 'https://placehold.co/400x300/333/FFF?text=The+Shape' },
    { id: 'hag', name: 'The Hag', image: 'https://placehold.co/400x300/333/FFF?text=The+Hag' },
    { id: 'doctor', name: 'The Doctor', image: 'https://placehold.co/400x300/333/FFF?text=The+Doctor' },
    { id: 'cannibal', name: 'The Cannibal', image: 'https://placehold.co/400x300/333/FFF?text=The+Cannibal' },
    { id: 'nightmare', name: 'The Nightmare', image: 'https://placehold.co/400x300/333/FFF?text=The+Nightmare' },
    { id: 'pig', name: 'The Pig', image: 'https://placehold.co/400x300/333/FFF?text=The+Pig' },
    { id: 'clown', name: 'The Clown', image: 'https://placehold.co/400x300/333/FFF?text=The+Clown' },
    { id: 'spirit', name: 'The Spirit', image: 'https://placehold.co/400x300/333/FFF?text=The+Spirit' },
    { id: 'legion', name: 'The Legion', image: 'https://placehold.co/400x300/333/FFF?text=The+Legion' },
    { id: 'plague', name: 'The Plague', image: 'https://placehold.co/400x300/333/FFF?text=The+Plague' },
    { id: 'ghostface', name: 'The Ghost Face', image: 'https://placehold.co/400x300/333/FFF?text=Ghost+Face' },
    { id: 'demogorgon', name: 'The Demogorgon', image: 'https://placehold.co/400x300/333/FFF?text=Demogorgon' },
    { id: 'oni', name: 'The Oni', image: 'https://placehold.co/400x300/333/FFF?text=The+Oni' },
    { id: 'deathslinger', name: 'The Deathslinger', image: 'https://placehold.co/400x300/333/FFF?text=Deathslinger' },
    { id: 'executioner', name: 'The Executioner', image: 'https://placehold.co/400x300/333/FFF?text=Pyramid+Head' }
];

// Estado por defecto
const defaultStats = {
    matches: 0,
    wins: 0,
    losses: 0,
    kills: 0
};

// Variables globales
let currentPage = 0;
let statsData = {};

// Elementos del DOM
const dom = {
    killerName: document.getElementById('killer-name'),
    killerImage: document.getElementById('killer-image'),
    statsGrid: document.getElementById('stats-grid'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    pageIndicator: document.getElementById('page-indicator'),
    resetBtn: document.getElementById('reset-btn')
};

// Cargar datos del localStorage
function loadData() {
    const storedData = localStorage.getItem('dbd_killer_book_data');
    if (storedData) {
        statsData = JSON.parse(storedData);
    }
    // Asegurarse de que todos los killers tengan entrada
    killers.forEach(killer => {
        if (!statsData[killer.id]) {
            statsData[killer.id] = { ...defaultStats };
        }
    });
}

// Guardar datos en localStorage
function saveData() {
    localStorage.setItem('dbd_killer_book_data', JSON.stringify(statsData));
}

// Renderizar la página actual
function renderPage() {
    const killer = killers[currentPage];

    // Actualizar info básica
    dom.killerName.textContent = killer.name;
    dom.killerImage.src = killer.image;
    dom.pageIndicator.textContent = `${currentPage + 1} / ${killers.length}`;

    // Actualizar botones de navegación
    dom.prevBtn.disabled = currentPage === 0;
    dom.nextBtn.disabled = currentPage === killers.length - 1;

    // Renderizar estadísticas
    renderStats(killer.id);
}

// Generar HTML de estadísticas
function renderStats(killerId) {
    dom.statsGrid.innerHTML = ''; // Limpiar

    const stats = statsData[killerId];
    const statLabels = {
        matches: 'Partidas Jugadas',
        wins: 'Victorias (Wins)',
        losses: 'Derrotas (Lose)',
        kills: 'Kills Totales'
    };

    Object.keys(defaultStats).forEach(key => {
        const box = document.createElement('div');
        box.className = 'stat-box';

        const label = document.createElement('label');
        label.textContent = statLabels[key];

        const controls = document.createElement('div');
        controls.className = 'controls';

        const minusBtn = document.createElement('button');
        minusBtn.textContent = '-';
        minusBtn.onclick = () => updateStat(killerId, key, -1);

        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'value';
        valueDisplay.textContent = stats[key];

        const plusBtn = document.createElement('button');
        plusBtn.textContent = '+';
        plusBtn.onclick = () => updateStat(killerId, key, 1);

        controls.appendChild(minusBtn);
        controls.appendChild(valueDisplay);
        controls.appendChild(plusBtn);

        box.appendChild(label);
        box.appendChild(controls);

        dom.statsGrid.appendChild(box);
    });
}

// Actualizar una estadística
function updateStat(killerId, statKey, delta) {
    const currentVal = statsData[killerId][statKey];
    const newVal = currentVal + delta;

    if (newVal < 0) return; // No permitir negativos

    statsData[killerId][statKey] = newVal;
    saveData();
    renderPage(); // Re-renderizar para mostrar el nuevo valor
}

// Resetear estadísticas del killer actual
function resetCurrentKiller() {
    const killerId = killers[currentPage].id;
    if (confirm(`¿Estás seguro de que quieres borrar las estadísticas de ${killers[currentPage].name}?`)) {
        statsData[killerId] = { ...defaultStats };
        saveData();
        renderPage();
    }
}

// Event Listeners
dom.prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        renderPage();
    }
});

dom.nextBtn.addEventListener('click', () => {
    if (currentPage < killers.length - 1) {
        currentPage++;
        renderPage();
    }
});

dom.resetBtn.addEventListener('click', resetCurrentKiller);

// Inicialización
loadData();
renderPage();
