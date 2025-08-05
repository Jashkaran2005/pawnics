import React, { useState } from 'react';
import PetCard from '../components/PetCard';

const Pets = () => {
  // Sample pets data (in a real app, this would come from an API)
  const [pets] = useState([
    {
      id: 1,
      name: "Buddy",
      type: "dog",
      breed: "Golden Retriever",
      age: 3,
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Luna",
      type: "cat",
      breed: "Persian",
      age: 2,
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop"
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
      id: 4,
      name: "Whiskers",
      type: "cat",
      breed: "Maine Coon",
      age: 4,
      image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop"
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
      id: 6,
      name: "Mittens",
      type: "cat",
      breed: "Siamese",
      age: 3,
      image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=300&fit=crop"
    },
    {
      id: 7,
      name: "Bella",
      type: "dog",
      breed: "Border Collie",
      age: 2,
      image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400&h=300&fit=crop"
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

  const [filter, setFilter] = useState('all');

  const filteredPets = pets.filter(pet => 
    filter === 'all' || pet.type === filter
  );

  return (
    <div className="pets-page">
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=400&fit=crop')`,
        minHeight: '40vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">Find Your Perfect Pet</h1>
              <p className="text-white lead">
                Browse our amazing pets looking for their forever homes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section py-4 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="filter-buttons text-center">
                <button 
                  className={`btn me-2 mb-2 ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('all')}
                >
                  All Pets ({pets.length})
                </button>
                <button 
                  className={`btn me-2 mb-2 ${filter === 'dog' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('dog')}
                >
                  Dogs ({pets.filter(p => p.type === 'dog').length})
                </button>
                <button 
                  className={`btn me-2 mb-2 ${filter === 'cat' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setFilter('cat')}
                >
                  Cats ({pets.filter(p => p.type === 'cat').length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pets Grid */}
      <section className="pets-grid section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-4">
              <h2 className="text-center">
                {filter === 'all' ? 'All Available Pets' : 
                 filter === 'dog' ? 'Available Dogs' : 'Available Cats'}
              </h2>
            </div>
          </div>
          <div className="row">
            {filteredPets.map(pet => (
              <div key={pet.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <PetCard pet={pet} />
              </div>
            ))}
          </div>
          
          {filteredPets.length === 0 && (
            <div className="row">
              <div className="col-12 text-center">
                <h3>No pets found</h3>
                <p>Try adjusting your filters or check back later for new arrivals.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section section-padding" style={{backgroundColor: 'var(--pistachio)'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="text-white mb-4">Can't Find What You're Looking For?</h2>
              <p className="text-white mb-4">
                Contact us to learn about upcoming arrivals or to discuss your specific preferences.
              </p>
              <a href="/contact" className="btn btn-white btn-lg">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pets;