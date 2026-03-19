import React, { useState } from 'react';
import { usePokemonDetail } from '../../hooks/usePokemon';
import { Loading, ErrorMessage, TypeBadge, StatBar, Button } from '../common';
import { getTypeColor } from '../../utils/normalizers';
import './PokemonDetail.css';

const getStatColor = (value) => {
  if (value < 50) return '#ff5959'; 
  if (value < 90) return '#fae078'; 
  return '#a7db8d';                 
};

function PokemonDetail({ pokemonId, onClose }) {
  const { pokemon, species, loading, error, retry } = usePokemonDetail(pokemonId);
  const [showShiny, setShowShiny] = useState(false);

  if (loading) return <div className="pokemon-detail--loading"><Loading variant="pokeball" /></div>;
  if (error) return <ErrorMessage onRetry={retry} />;
  if (!pokemon) return null;

  const typeColor = getTypeColor(pokemon.primaryType);
  const imageSrc = showShiny ? pokemon.sprites.shiny : pokemon.sprites.artwork;

  return (
    <div className="pokemon-detail">
      <div className="pokemon-detail__layout">
        
        <div className="pokemon-detail__left" style={{ backgroundColor: typeColor }}>
          <header className="pokemon-detail__header">
            <div className="header-top">
              <span className="pokemon-detail__id">#{String(pokemon.id).padStart(3, '0')}</span>
              <div className="special-badges">
                {species?.isLegendary && <span className="status-badge legendary">Legendary</span>}
                {species?.isMythical && <span className="status-badge mythical">Mythical</span>}
              </div>
            </div>
            <h2 className="pokemon-detail__name">{pokemon.displayName}</h2>
            <div className="pokemon-detail__types">
              {pokemon.types?.map(t => (
                <TypeBadge key={t.name} type={t.name} size="medium" />
              ))}
            </div>
          </header>

          <div className="pokemon-detail__image-container">
            <img src={imageSrc} alt={pokemon.displayName} className="pokemon-detail__image" />
            <div className="pokemon-detail__toggle-wrapper">
              <Button variant="secondary" size="small" onClick={() => setShowShiny(!showShiny)}>
                {showShiny ? '✨ SHINY' : 'DEFAULT'}
              </Button>
            </div>
          </div>

          <div className="pokemon-detail__footer-stats">
            <div className="f-stat"><span className="label">HT</span><span className="value">{pokemon.formattedHeight}</span></div>
            <div className="f-stat"><span className="label">WT</span><span className="value">{pokemon.formattedWeight}</span></div>
            <div className="f-stat"><span className="label">XP</span><span className="value">{pokemon.baseExperience}</span></div>
          </div>
        </div>

        <div className="pokemon-detail__right">
          <section className="detail-section">
            <h4>Biometric Data</h4>
            <p className="description-text">{species?.flavorText || "No data found."}</p>
          </section>

          <section className="detail-section">
            <h4>Performance Analysis</h4>
            <div className="stats-grid">
              {pokemon.stats?.map(s => (
                <StatBar 
                  key={s.name} 
                  label={s.displayName} 
                  value={s.baseStat} 
                  color={getStatColor(s.baseStat)} 
                />
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h4>Abilities</h4>
            <div className="tag-list">
              {pokemon.abilities?.map(a => (
                <span key={a.name} className={`ability-tag ${a.isHidden ? 'hidden' : ''}`}>
                  {a.displayName} {a.isHidden && '(H)'}
                </span>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h4>Combat Maneuvers</h4>
            <div className="tag-list">
              {pokemon.moves && pokemon.moves.length > 0 ? (
                pokemon.moves.slice(0, 16).map((moveName, idx) => (
                  <span key={`${moveName}-${idx}`} className="move-tag">
                    {moveName.replace(/-/g, ' ')}
                  </span>
                ))
              ) : (
                <span className="no-data">Scanning combat data...</span>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetail;
