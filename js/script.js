const generateBtn = document.getElementById('generateBtn');
const pokemonCard = document.getElementById('pokemonCard');

const typeTranslations = {
    'normal': 'Normal', 'fire': 'Fogo', 'water': 'Água',
    'electric': 'Elétrico', 'grass': 'Planta', 'ice': 'Gelo',
    'fighting': 'Lutador', 'poison': 'Venenoso', 'ground': 'Terra',
    'flying': 'Voador', 'psychic': 'Psíquico', 'bug': 'Inseto',
    'rock': 'Pedra', 'ghost': 'Fantasma', 'dragon': 'Dragão',
    'dark': 'Sombrio', 'steel': 'Aço', 'fairy': 'Fada'
};

async function fetchRandomPokemon() {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    
    pokemonCard.classList.remove('show', 'hidden');
    pokemonCard.classList.add('loading-state');
    pokemonCard.innerHTML = '<div class="loading">Buscando Pokémon...</div>';
    
    generateBtn.disabled = true;
    
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        if (!response.ok) throw new Error();
        
        const data = await response.json();
        displayPokemon(data);
    } catch (error) {
        console.error('Erro ao buscar o Pokémon:', error);
        pokemonCard.innerHTML = '<div class="loading error">Erro ao buscar Pokémon! Tente novamente.</div>';
    } finally {
        generateBtn.disabled = false;
    }
}

function displayPokemon(pokemon) {
    const formattedId = pokemon.id.toString().padStart(3, '0');
    const primaryType = pokemon.types[0].type.name;
    const translatedType = typeTranslations[primaryType] || primaryType;
    const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
    
    pokemonCard.classList.remove('loading-state');
    
    pokemonCard.innerHTML = `
        <img src="${imageUrl}" alt="${pokemon.name}">
        <div class="card-info">
            <div class="name-number">
                <span class="pokemon-name">${pokemon.name}</span>
                <span class="pokemon-number">nº ${formattedId}</span>
            </div>
            <span class="pokemon-type type-${primaryType}">${translatedType}</span>
        </div>
    `;
    
    requestAnimationFrame(() => {
        pokemonCard.classList.remove('hidden', 'show');
        void pokemonCard.offsetWidth; 
        pokemonCard.classList.add('show');
    });
}

generateBtn.addEventListener('click', fetchRandomPokemon);