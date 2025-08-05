import React from 'react';
import { Link } from 'react-router-dom';

const PetCard = ({ pet }) => {
  return (
    <Link to={`/pets/${pet.type}s/${pet.id}`} className="text-decoration-none">
      <div className="card text-center h-100 image-zoom-effect">
        <div className="image-holder">
          <img 
            src={pet.image} 
            alt={pet.name}
            className="card-img-top"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Pet+Photo';
            }}
          />
        </div>
        <div className="card-body">
          <h5 className="card-title">{pet.name}</h5>
          {pet.breed && (
            <p className="card-text text-muted small">{pet.breed}</p>
          )}
          {pet.age && (
            <p className="card-text text-muted small">{pet.age} years old</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default PetCard;