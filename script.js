
// Base de datos de Pokémon

const pokemon = [
    { id: 25, name: "Pikachu", type: "Eléctrico", css: "electrico", hp: 35, attack: 55, defense: 40, speed: 90 },
    { id: 6, name: "Charizard", type: "Fuego", css: "fuego", hp: 78, attack: 84, defense: 78, speed: 100 },
    { id: 9, name: "Blastoise", type: "Agua", css: "agua", hp: 79, attack: 83, defense: 100, speed: 78 },
    { id: 3, name: "Venusaur", type: "Planta", css: "planta", hp: 80, attack: 82, defense: 83, speed: 80 },
    { id: 150, name: "Mewtwo", type: "Psíquico", css: "psiquico", hp: 106, attack: 110, defense: 90, speed: 130 },
    { id: 94, name: "Gengar", type: "Fantasma", css: "fantasma", hp: 60, attack: 65, defense: 60, speed: 110 },
    { id: 143, name: "Snorlax", type: "Normal", css: "normal", hp: 160, attack: 110, defense: 65, speed: 30 },
    { id: 149, name: "Dragonite", type: "Dragón", css: "dragon", hp: 91, attack: 134, defense: 95, speed: 80 },
    { id: 133, name: "Eevee", type: "Normal", css: "normal", hp: 55, attack: 55, defense: 50, speed: 55 },
    { id: 130, name: "Gyarados", type: "Agua", css: "agua", hp: 95, attack: 125, defense: 79, speed: 81 },
    { id: 151, name: "Mew", type: "Psíquico", css: "psiquico", hp: 100, attack: 100, defense: 100, speed: 100 },
    { id: 59, name: "Arcanine", type: "Fuego", css: "fuego", hp: 90, attack: 110, defense: 80, speed: 95 }
];

// Elementos del documento HTML

const list = document.getElementById("pokemon-list");
const search = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

const select1 = document.getElementById("pokemon1");
const select2 = document.getElementById("pokemon2");

const battleBtn = document.getElementById("battleBtn");
const result = document.getElementById("result");

// Sistema de favoritos

let favorites = [];

try {

    favorites = JSON.parse(
        localStorage.getItem("pokemonFavorites")
    ) || [];

    if (!Array.isArray(favorites)) {
        favorites = [];
    }

} catch {

    favorites = [];

}

let onlyFavorites = false;

// Obtener imágenes de Pokémon

function imageURL(id) {

    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

}

// Generar barras de estadísticas

function statBar(name, value) {

    return `
        <div class="stat">
            ${name}: ${value}

            <div class="bar">
                <span style="width:${value / 160 * 100}%">
                </span>
            </div>

        </div>
    `;

}

// Normalizar el texto de búsqueda

function normalizeText(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}

// Mostrar Pokémon utilizando filter y map

function renderPokemon() {

    const query = normalizeText(search.value);

    // Filtrar los Pokémon que coinciden con la búsqueda

    const filtered = pokemon.filter(p => {

        const matchesSearch =
            normalizeText(p.name).includes(query) ||
            normalizeText(p.type).includes(query);

        const matchesFavorites =
            !onlyFavorites || favorites.includes(p.id);

        return matchesSearch && matchesFavorites;

    });

    // Limpiar resultados anteriores

    list.innerHTML = "";

    // Mensaje cuando no existen resultados

    if (filtered.length === 0) {

        list.innerHTML = `
            <li class="empty-message">
                No se encontraron Pokémon.
            </li>
        `;

        return;

    }

    // Transformar los Pokémon en elementos li utilizando map

    const pokemonElements = filtered.map(p => {

        const card = document.createElement("li");

        card.className = "pokemon-card";

        card.innerHTML = `

            <button class="favorite"
                aria-label="Cambiar favorito de ${p.name}"
                aria-pressed="${favorites.includes(p.id)}"
                onclick="toggleFavorite(${p.id})">

                ${favorites.includes(p.id) ? "★" : "☆"}

            </button>

            <img src="${imageURL(p.id)}" alt="${p.name}">

            <h3>${p.name}</h3>

            <span class="type ${p.css}">
                ${p.type}
            </span>

            ${statBar("Vida", p.hp)}

            ${statBar("Ataque", p.attack)}

            ${statBar("Defensa", p.defense)}

            ${statBar("Velocidad", p.speed)}

        `;

        return card;

    });

    // Insertar el nuevo array de elementos li en la lista ul

    list.append(...pokemonElements);

}

// Ejecutar la búsqueda al presionar el botón

searchButton.addEventListener("click", () => {

    onlyFavorites = false;

    renderPokemon();

});

// Ejecutar la búsqueda al presionar Enter

search.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        onlyFavorites = false;

        renderPokemon();

    }

});

// Búsqueda en tiempo real

search.addEventListener("input", renderPokemon);

// Agregar o eliminar Pokémon favoritos

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    try {

        localStorage.setItem(
            "pokemonFavorites",
            JSON.stringify(favorites)
        );

    } catch {

        // Los favoritos permanecen durante la sesión.

    }

    renderPokemon();

}

// Mostrar solamente los favoritos

document.getElementById("favoritesBtn")
    .addEventListener("click", () => {

        onlyFavorites = true;

        search.value = "";

        renderPokemon();

    });

// Mostrar todos los Pokémon

document.getElementById("allBtn")
    .addEventListener("click", () => {

        onlyFavorites = false;

        search.value = "";

        renderPokemon();

    });

// Crear las opciones de los combatientes

select1.append(
    ...pokemon.map(p => new Option(p.name, p.id))
);

select2.append(
    ...pokemon.map(p => new Option(p.name, p.id))
);

// Combatientes iniciales

select1.value = 6;
select2.value = 9;

// Actualizar imágenes y barras de vida

function updateFighters() {

    document.getElementById("fighter1").src =
        imageURL(select1.value);

    document.getElementById("fighter2").src =
        imageURL(select2.value);

    document.getElementById("health1").value = 100;

    document.getElementById("health2").value = 100;

    result.textContent = "¡Preparados para combatir!";

}

select1.addEventListener("change", updateFighters);

select2.addEventListener("change", updateFighters);

// Tiempo de espera entre ataques

function wait(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

// Calcular el daño de cada ataque

function calculateDamage(attacker, defender) {

    const random = 0.85 + Math.random() * 0.3;

    return Math.max(

        5,

        Math.round(
            attacker.attack / defender.defense * 20 * random
        )

    );

}

// Simulador de batallas

async function battle() {

    const p1 = pokemon.find(
        p => p.id === Number(select1.value)
    );

    const p2 = pokemon.find(
        p => p.id === Number(select2.value)
    );

    // Evitar una batalla entre Pokémon iguales

    if (p1.id === p2.id) {

        result.textContent =
            "Selecciona dos Pokémon diferentes.";

        return;

    }

    battleBtn.disabled = true;

    select1.disabled = true;

    select2.disabled = true;

    let hp = [p1.hp, p2.hp];

    const fighters = [p1, p2];

    const images = [

        document.getElementById("fighter1"),

        document.getElementById("fighter2")

    ];

    const bars = [

        document.getElementById("health1"),

        document.getElementById("health2")

    ];

    bars[0].value = 100;

    bars[1].value = 100;

    // El Pokémon más rápido comienza la batalla

    let turn = p1.speed >= p2.speed ? 0 : 1;

    result.textContent = "¡Comienza la batalla!";

    await wait(600);

    // Ejecutar ataques mientras ambos tengan vida

    while (hp[0] > 0 && hp[1] > 0) {

        const target = 1 - turn;

        const damage = calculateDamage(

            fighters[turn],

            fighters[target]

        );

        hp[target] = Math.max(
            0,
            hp[target] - damage
        );

        // Animaciones de ataque y daño

        images[turn].classList.add("attack");

        images[target].classList.add("damage");

        // Actualizar barra de vida

        bars[target].value =
            hp[target] / fighters[target].hp * 100;

        result.textContent =
            `${fighters[turn].name} ataca y causa ${damage} puntos de daño.`;

        await wait(650);

        images[turn].classList.remove("attack");

        images[target].classList.remove("damage");

        turn = target;

        await wait(150);

    }

    // Determinar al ganador

    const winner = hp[0] > 0 ? p1 : p2;

    result.textContent =
        `🏆 ¡${winner.name} ha ganado la batalla!`;

    battleBtn.disabled = false;

    select1.disabled = false;

    select2.disabled = false;

}

// Iniciar batalla al presionar el botón

battleBtn.addEventListener("click", battle);

// Inicializar la aplicación

renderPokemon();

updateFighters();
