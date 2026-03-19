import React, { useState } from 'react';
import TypeBadge from '../common/TypeBadge';
import { Card } from '../common';
import { getTypeColor } from '../../utils/normalizers';
import './PokemonCard.css';

const PLACEHOLDER_IMAGE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';

function PokemonCard({ pokemon, onClick, selected = false, className = '' }) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!pokemon) return null;

  const types = pokemon.types || [];
  const primaryType = pokemon.primaryType || (types[0]?.type?.name || types[0]?.name || 'normal');
  const primaryColor = getTypeColor(primaryType) || '#00f2ff';
  
  const imageSrc = imageError ? PLACEHOLDER_IMAGE : (pokemon.sprites?.artwork || pokemon.sprites?.front);

  return (
    <Card
      clickable={Boolean(onClick)}
      selected={selected}
      onClick={() => onClick?.(pokemon)}
      className={`pokemon-card ${className}`}
    >
      <div 
        className="pokemon-card__background" 
        style={{ background: `linear-gradient(135deg, ${primaryColor}11 0%, ${primaryColor}33 100%)` }} 
      />
      
      <div className="pokemon-card__scanner"></div>
      
      <div className="pokemon-card__content">
        <span className="pokemon-card__id">#{String(pokemon.id || 0).padStart(3, '0')}</span>
        
        <div className={`pokemon-card__image-container ${imageLoaded ? 'loaded' : 'loading'}`}>
          <img
            src={imageSrc}
            alt={pokemon.name}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className="pokemon-card__image"
          />
        </div>
        
        <h3 className="pokemon-card__name">{pokemon.name}</h3>
        
        <div className="pokemon-card__types">
          {types.map((t, i) => (
            <TypeBadge 
              key={i} 
              type={t.type?.name || t.name || t} 
              size="small" 
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

export default PokemonCard;
