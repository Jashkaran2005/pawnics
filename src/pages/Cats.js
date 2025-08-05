import React, { useState } from 'react';
import PetCard from '../components/PetCard';

const Cats = () => {
  const [cats] = useState([
    {
      id: 2,
      name: "Luna",
      type: "cat",
      breed: "Persian",
      age: 2,
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Whiskers",
      type: "cat",
      breed: "Maine Coon",
      age: 4,
      image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      name: "Mittens",
      type: "cat",
      breed: "Siamese",
      age: 3,
      image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop"
    },
    {
      id: 8,
      name: "Shadow",
      type: "cat",
      breed: "British Shorthair",
      age: 1,
      image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=300&fit=crop"
    }
  ]);

  return (
    <div className="cats-page">
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1200&h=400&fit=crop')`,
        minHeight: '40vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">Available Cats</h1>
              <p className="text-white lead">
                Find your perfect feline friend
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pets-grid section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-4">
              <h2 className="text-center">Cats Looking for Homes</h2>
            </div>
          </div>
          <div className="row">
            {cats.map(cat => (
              <div key={cat.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <PetCard pet={cat} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cats;