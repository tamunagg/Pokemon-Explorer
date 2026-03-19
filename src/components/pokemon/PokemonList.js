import React, { useEffect, useRef } from 'react';
import PokemonCard from './PokemonCard';
import { Loading, ErrorMessage } from '../common';
import './PokemonList.css';

const PokemonList = ({ 
  pokemon = [], 
  loading, 
  error, 
  hasMore, 
  onLoadMore, 
  onRetry, 
  onPokemonClick,
  selectedPokemonId 
}) => {
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore]);

  if (error && pokemon.length === 0) {
    return (
      <div className="pokemon-list__status-wrap">
        <ErrorMessage message={error} onRetry={onRetry} />
      </div>
    );
  }

  if (loading && pokemon.length === 0) {
    return (
      <div className="pokemon-list__status-wrap">
        <Loading variant="pokeball" text="INITIALIZING DATABASE SCAN..." />
      </div>
    );
  }

  return (
    <div className="pokemon-list">
      <div className="pokemon-list__grid">
        {pokemon.map((p) => (
          <PokemonCard 
            key={p.id} 
            pokemon={p} 
            selected={p.id === selectedPokemonId}
            onClick={onPokemonClick}
            className="slide-up"
          />
        ))}
      </div>

      <div ref={observerTarget} className="pokemon-list__sentinel">
        {loading && pokemon.length > 0 && (
          <div className="scanning-feedback">
            <span className="scanning-text">RETRIEVING ENCRYPTED DATA...</span>
            <div className="scanning-bar"></div>
          </div>
        )}
        {!hasMore && pokemon.length > 0 && (
          <p className="pokemon-list__end-message">--- END OF DATABASE ---</p>
        )}
      </div>

      {pokemon.length === 0 && !loading && (
        <div className="pokemon-list__empty">
          <p>NO DATA DETECTED IN SCAN RANGE.</p>
        </div>
      )}
    </div>
  );
};

export default PokemonList;
