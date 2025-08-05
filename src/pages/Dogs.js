import React, { useState } from 'react';
import PetCard from '../components/PetCard';

const Dogs = () => {
  const [dogs] = useState([
    {
      id: 1,
      name: "Buddy",
      type: "dog",
      breed: "Golden Retriever",
      age: 3,
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Max",
      type: "dog",
      breed: "Labrador",
      age: 1,
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      name: "Rocky",
      type: "dog",
      breed: "German Shepherd",
      age: 2,
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop"
    },
    {
      id: 7,
      name: "Bella",
      type: "dog",
      breed: "Border Collie",
      age: 2,
      image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400&h=300&fit=crop"
    }
  ]);

  return (
    <div className="dogs-page">
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=400&fit=crop')`,
        minHeight: '40vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">Available Dogs</h1>
              <p className="text-white lead">
                Find your perfect canine companion
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pets-grid section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-4">
              <h2 className="text-center">Dogs Looking for Homes</h2>
            </div>
          </div>
          <div className="row">
            {dogs.map(dog => (
              <div key={dog.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <PetCard pet={dog} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dogs;