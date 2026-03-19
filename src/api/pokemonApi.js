import apiCache from './cache';

const BASE_URL = 'https://pokeapi.co/api/v2';
class ApiError extends Error {
  constructor(message, status, originalError = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.originalError = originalError;
  }
}

async function fetchWithTimeout(url, options = {}, timeout = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timer);
    return response;
  } catch (error) {
    clearTimeout(timer);
    throw error;
  }
}

async function cachedFetch(url, options = {}) {
  const cacheKey = apiCache.generateKey(url, options.params || {});
  
  const cachedData = apiCache.get(cacheKey);
  if (cachedData) {
    return { data: cachedData, fromCache: true };
  }
  
  try {
    const response = await fetchWithTimeout(url, options);
    
    if (!response.ok) {
      throw new ApiError(`API responded with ${response.status}`, response.status);
    }
    
    const data = await response.json();
    
    apiCache.set(cacheKey, data);
    
    return { data, fromCache: false };
  } catch (error) {

    if (error instanceof ApiError) throw error;
    throw new ApiError(error.message || 'Network error', 0, error);
  }
}

export async function getPokemonList(limit = 20, offset = 0) {
  const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`;
  return cachedFetch(url);
}

export async function getPokemonDetail(nameOrId) {
  const url = `${BASE_URL}/pokemon/${nameOrId}`;
  return cachedFetch(url);
}

export async function getPokemonSpecies(nameOrId) {
  const url = `${BASE_URL}/pokemon-species/${nameOrId}`;
  return cachedFetch(url);
}

export async function getBatchPokemonDetails(pokemonList) {
  const promises = pokemonList.map(p => {
    const name = p.name || p.id;
    return getPokemonDetail(name).catch(err => ({
      success: false,
      error: err.message,
      name: name
    }));
  });

  const results = await Promise.allSettled(promises);

  return results.map((result, index) => {
    if (result.status === 'fulfilled' && !result.value.error) {
      return { 
        success: true, 
        data: result.value.data, 
        fromCache: result.value.fromCache 
      };
    }

    return { 
      success: false, 
      error: result.value?.error || 'Unknown error', 
      name: pokemonList[index].name 
    };
  });
}

export function getCacheStats() {
  return apiCache.getStats();
}

export function clearCache() {
  apiCache.clear();
}

export { ApiError };
