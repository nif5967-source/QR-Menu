const dishes = [
    {
        id: "classic-burger",
        name: "Klassik Gamburger",
        price: "35 000 so‘m",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
        glbUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb", // Bu yerga aniq .glb model manzilingizni qo'ying
        usdzUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz"
    },
    {
        id: "double-burger",
        name: "Dabl Burger",
        price: "45 000 so‘m",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80",
        glbUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        usdzUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz"
    },
    {
        id: "cheese-burger",
        name: "Chizburger",
        price: "38 000 so‘m",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80",
        glbUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        usdzUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.usdz"
    }
];

const menuContainer = document.getElementById('menu-container');

function renderMenu() {
    menuContainer.innerHTML = dishes.map(dish => `
        <div class="dish-card">
            <img src="${dish.image}" alt="${dish.name}">
            <h2>${dish.name}</h2>
            <div class="price">${dish.price}</div>
            <button class="ar-button" onclick="openAr('${dish.id}')">AR Ko‘rish</button>
        </div>
    `).join('');
}

function openAr(dishId) {
    const dish = dishes.find(d => d.id === dishId);
    if (!dish) return;

    document.getElementById('modal-dish-title').textContent = dish.name;
    const viewer = document.getElementById('ar-viewer');
    viewer.setAttribute('src', dish.glbUrl);
    viewer.setAttribute('ios-src', dish.usdzUrl);

    document.getElementById('ar-modal').classList.remove('hidden');
}

function closeAr() {
    document.getElementById('ar-modal').classList.add('hidden');
    const viewer = document.getElementById('ar-viewer');
    viewer.removeAttribute('src'); // Videoni to'xtatish uchun modelni bo'shatamiz
}

// Modalni ekrandan tashqari bosganda ham yopish
window.onclick = function(event) {
    const modal = document.getElementById('ar-modal');
    if (event.target == modal) {
        closeAr();
    }
}

renderMenu();
