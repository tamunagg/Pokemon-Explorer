import { useState, useCallback, useRef, useEffect } from 'react';
import {
  getPokemonList,
  getPokemonDetail,
  getPokemonSpecies,
  getBatchPokemonDetails,
} from '../api/pokemonApi';
import {
  normalizePokemonListItem,
  normalizePokemonDetail,
  normalizePokemonSpecies,
} from '../utils/normalizers';

export function usePokemonList(pageSize = 20) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [fromCache, setFromCache] = useState(false);

  const fetchPokemon = useCallback(async (pageNum, reset = false) => {
    setLoading(true);
    setError(null);

    try {
      const offset = pageNum * pageSize;
      const response = await getPokemonList(pageSize, offset);
      const data = response.data; 
      
      const basicList = data.results.map((item, index) => 
        normalizePokemonListItem(item, offset + index)
      );

      const detailResults = await getBatchPokemonDetails(basicList);
      
      const fullData = basicList.map((p, index) => {
        const details = detailResults[index];
        return details.success ? normalizePokemonDetail(details.data) : p;
      });

      setPokemon(prev => reset ? fullData : [...prev, ...fullData]);
      setHasMore(!!data.next);
      setPage(pageNum);
      setFromCache(response.fromCache);
      
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch Pokemon');
      setLoading(false);
    }
  }, [pageSize]);

  useEffect(() => {
    fetchPokemon(0, true);
  }, [fetchPokemon]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchPokemon(page + 1);
    }
  }, [loading, hasMore, page, fetchPokemon]);

  const refresh = useCallback(() => {
    setPage(0);
    fetchPokemon(0, true);
  }, [fetchPokemon]);

  return { pokemon, loading, error, hasMore, loadMore, refresh, fromCache };
}

export function usePokemonDetail(nameOrId) {
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fromCache, setFromCache] = useState(false);
  const requestRef = useRef(0);

  const fetchData = useCallback(async () => {
    if (!nameOrId) {
      setPokemon(null);
      setSpecies(null);
      setLoading(false);
      return;
    }
    const requestId = ++requestRef.current;
    setLoading(true);
    setError(null);

    try {
      const [detailRes, speciesRes] = await Promise.allSettled([
        getPokemonDetail(nameOrId),
        getPokemonSpecies(nameOrId)
      ]);
      if (requestId !== requestRef.current) return;

      if (detailRes.status === 'fulfilled') {
        setPokemon(normalizePokemonDetail(detailRes.value.data));
        setFromCache(detailRes.value.fromCache);
      } else {
        throw new Error('Failed to fetch Pokemon details');
      }
      if (speciesRes.status === 'fulfilled') {
        setSpecies(normalizePokemonSpecies(speciesRes.value.data));
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch Pokemon');
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
  }, [nameOrId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const retry = useCallback(() => { fetchData(); }, [fetchData]);

  return { pokemon, species, loading, error, retry, fromCache };
}


export function usePokemonSearch(pokemonList = []) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (term) => {
    const cleanTerm = term.trim().toLowerCase();
    
    if (!cleanTerm) {
      setResults([]);
      setError(null);
      setSearchTerm('');
      return;
    }

    setLoading(true);
    setError(null);
    setSearchTerm(cleanTerm);

    const localMatches = pokemonList.filter(p => 
      p.name.toLowerCase().includes(cleanTerm) || 
      p.id.toString() === cleanTerm
    );
    
    if (localMatches.length > 0) {
      setResults(localMatches);
      setLoading(false);
      return;
    }

    try {
      const response = await getPokemonDetail(cleanTerm);
      setResults([normalizePokemonDetail(response.data)]);
    } catch (err) {
      setResults([]);
      setError('No matching holographic signal found.');
    } finally {
      setLoading(false);
    }
  }, [pokemonList]);

  const clear = useCallback(() => {
    setSearchTerm('');
    setResults([]);
    setError(null);
  }, []);

  return {
    searchTerm,
    results,
    loading,
    error,
    search,
    clear,
  };
}
