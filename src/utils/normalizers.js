export function safeGet(obj, path, defaultValue = null) {
  if (!obj) return defaultValue;
  
  const keys = path.split('.');
  let result = obj;

  for (const key of keys) {
    if (result && Object.prototype.hasOwnProperty.call(result, key)) {
      result = result[key];
    } else {
      return defaultValue;
    }
  }

  return result === undefined || result === null ? defaultValue : result;
}

export function capitalize(str) {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatPokemonName(name) {
  if (!name) return 'Unknown';
  return name.split('-').map(part => capitalize(part)).join(' ');
}

export function normalizePokemonListItem(pokemon, index = 0) {
  if (!pokemon) return null;
  
  const idMatch = pokemon.url.match(/\/pokemon\/(\d+)\//);
  const id = idMatch ? parseInt(idMatch[1]) : (index + 1);

  return {
    id: id,
    name: pokemon.name,
    displayName: formatPokemonName(pokemon.name),
    url: pokemon.url,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  };
}

export function normalizePokemonDetail(data) {
  if (!data) return getDefaultPokemonDetail();

  const heightInMeters = data.height / 10;
  const weightInKg = data.weight / 10;

  return {
    id: data.id,
    name: data.name,
    displayName: formatPokemonName(data.name),
    height: heightInMeters,
    weight: weightInKg,
    baseExperience: data.base_experience,
    types: data.types.map(t => ({
      name: t.type.name,
      displayName: capitalize(t.type.name)
    })),
    stats: data.stats.map(s => ({
      name: s.stat.name,
      displayName: formatStatName(s.stat.name),
      baseStat: s.base_stat
    })),
    abilities: data.abilities.map(a => ({
      name: a.ability.name,
      displayName: formatPokemonName(a.ability.name),
      isHidden: a.is_hidden
    })),
    sprites: {
      front: safeGet(data, 'sprites.front_default'),
      artwork: safeGet(data, 'sprites.other.official-artwork.front_default'),
      shiny: safeGet(data, 'sprites.front_shiny')
    },
    moves: data.moves ? data.moves.map(m => m.move.name) : [],
    totalMoves: data.moves ? data.moves.length : 0,
    primaryType: data.types[0]?.type?.name || 'normal',
    formattedHeight: `${heightInMeters}m`,
    formattedWeight: `${weightInKg}kg`
  };
}

function formatStatName(statName) {
  const statNameMap = {
    'hp': 'HP',
    'attack': 'Attack',
    'defense': 'Defense',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    'speed': 'Speed',
  };
  return statNameMap[statName] || formatPokemonName(statName);
}

export function getDefaultPokemonDetail() {
  return {
    id: 0,
    name: 'unknown',
    displayName: 'Unknown Pokemon',
    height: 0,
    weight: 0,
    baseExperience: 0,
    types: [],
    stats: [],
    abilities: [],
    sprites: {
      front: null,
      artwork: null,
    },
    moves: [],
    totalMoves: 0,
    primaryType: 'normal',
    formattedHeight: '0m',
    formattedWeight: '0kg',
  };
}

export function normalizePokemonSpecies(data) {
  if (!data) return getDefaultPokemonSpecies();

  const englishFlavor = data.flavor_text_entries.find(entry => entry.language.name === 'en');
  const englishGenus = data.genera.find(entry => entry.language.name === 'en');

  return {
    id: data.id,
    name: data.name,
    color: data.color?.name || 'gray',
    habitat: data.habitat?.name || 'unknown',
    isLegendary: data.is_legendary || false,
    isMythical: data.is_mythical || false,
    flavorText: englishFlavor ? englishFlavor.flavor_text.replace(/[\f\n\r]/g, ' ') : 'No description available.',
    genus: englishGenus ? englishGenus.genus : '',
  };
}

export function getDefaultPokemonSpecies() {
  return {
    id: 0,
    name: 'unknown',
    color: 'gray',
    habitat: 'unknown',
    isLegendary: false,
    isMythical: false,
    flavorText: 'No description available.',
    genus: '',
  };
}

export function getTypeColor(typeName) {
  const typeColors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  };
  return typeColors[typeName] || '#68A090';
}

export function calculateStatPercentage(baseStat, maxStat = 255) {
  return Math.min(100, Math.round((baseStat / maxStat) * 100));
}
