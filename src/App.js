import React, { useState, useCallback } from 'react';
import { usePokemonList, usePokemonSearch } from './hooks/usePokemon';
import { PokemonList, PokemonDetail } from './components/pokemon';
import { SearchInput, Modal, SettingsMenu } from './components/common';
import { clearCache } from './api/pokemonApi';
import './App.css';

function App() {
  const [selectedPokemonId, setSelectedPokemonId] = useState(null);
  const [showCacheStats, setShowCacheStats] = useState(false);

  const { pokemon, loading, refresh, hasMore, loadMore, error } = usePokemonList(20);

  const {
    results: searchResults,
    loading: searchLoading,
    search,
    clear: clearSearch,
  } = usePokemonSearch(pokemon);

  const handlePokemonClick = useCallback((p) => {
    if (!p) return;
    const id = p.id ? Number(p.id) : Number(p); 
    setSelectedPokemonId(id);
  }, []);

  const handleSearch = useCallback((term) => {
    if (term) search(term);
    else clearSearch();
  }, [search, clearSearch]);

  const handleNext = useCallback((e) => {
    e.stopPropagation();
    setSelectedPokemonId(prev => prev + 1);
  }, []);

  const handlePrev = useCallback((e) => {
    e.stopPropagation();
    setSelectedPokemonId(prev => (prev > 1 ? prev - 1 : 1));
  }, []);

  const handleClose = useCallback(() => {
    setSelectedPokemonId(null);
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-top">
          <h1 className="app__title">Pokemon Explorer</h1>
          <div className="app__search-container">
            <SearchInput onSearch={handleSearch} onClear={clearSearch} loading={searchLoading} />
          </div>
          <div className="app__actions">
            <SettingsMenu>
              <SettingsMenu.Item onClick={() => setShowCacheStats(!showCacheStats)}>
                {showCacheStats ? 'Hide Cache Info' : 'Show Cache Info'}
              </SettingsMenu.Item>
              <SettingsMenu.Item onClick={() => { clearCache(); refresh(); }}>
                Clear Cache
              </SettingsMenu.Item>
            </SettingsMenu>
          </div>
        </div>

        {showCacheStats && (
          <div className="cache-stats-bar">
            <div className="stat-box">
              <span className="label">Total Entries</span>
              <span className="value">{pokemon.length || 0}</span>
            </div>
            <div className="stat-box">
              <span className="label">Valid</span>
              <span className="value">{pokemon.length || 0}</span>
            </div>
            <div className="stat-box">
              <span className="label">Expired</span>
              <span className="value">0</span>
            </div>
            <div className="stat-box">
              <span className="label">List Source</span>
              <span className="value">Fresh</span>
            </div>
          </div>
        )}

        <div className={`app__header-results ${searchResults.length > 0 ? 'is-expanded' : ''}`}>
          <div className="results-container">
            {searchResults.map((p) => (
              <div key={p.id} className="search-pod" onClick={() => handlePokemonClick(p)}>
                <div className="pod__img-holder">
                  <img src={p.sprites?.artwork || p.sprites?.front} alt={p.name} />
                </div>
                <div className="pod__text">
                  <span className="pod__id">#{String(p.id).padStart(3, '0')}</span>
                  <span className="pod__name">{p.displayName || p.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="app__main">
        <PokemonList 
          pokemon={pokemon} 
          loading={loading}
          hasMore={hasMore}
          onLoadMore={loadMore}
          onPokemonClick={handlePokemonClick} 
          selectedPokemonId={selectedPokemonId}
        />
      </main>
{selectedPokemonId && (
        <Modal isOpen={!!selectedPokemonId} onClose={handleClose}>
          <button className="nav-arrow-ext prev" onClick={handlePrev}>
             <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="3" fill="none"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          
          <PokemonDetail pokemonId={selectedPokemonId} />

          <button className="nav-arrow-ext next" onClick={handleNext}>
            <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="3" fill="none"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </Modal>
      )}
    </div>
  );
}

export default App;