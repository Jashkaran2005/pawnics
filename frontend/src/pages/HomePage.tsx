import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pet, CatApiResponse, DogApiResponse } from '../types';
import { petsAPI, animalAPI } from '../services/api';

const HomePage: React.FC = () => {
  const [latestPets, setLatestPets] = useState<Pet[]>([]);
  const [randomCat, setRandomCat] = useState<CatApiResponse | null>(null);
  const [randomDog, setRandomDog] = useState<DogApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [petsResponse, catResponse, dogResponse] = await Promise.all([
          petsAPI.getLatestPets(),
          animalAPI.getRandomCat(),
          animalAPI.getRandomDog(),
        ]);

        setLatestPets(petsResponse.pets);
        setRandomCat(catResponse);
        setRandomDog(dogResponse);
      } catch (error) {
        console.error('Error fetching homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-body">
      {/* Hero Section */}
      <section className="hero-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4" style={{ fontFamily: 'Cinzel, sans-serif', fontWeight: 600, color: '#01533b' }}>
                Find Your Perfect Companion
              </h1>
              <p className="lead" style={{ fontFamily: 'Poppins, sans-serif', color: '#666', fontSize: '1.25rem' }}>
                Connect with loving pets in need of homes. Every adoption makes a difference.
              </p>
              <div className="d-flex gap-3 mt-4">
                <Link to="/pets" className="btn btn-primary btn-lg" style={{ backgroundColor: '#01533b', borderColor: '#01533b' }}>
                  Find Pets
                </Link>
                <Link to="/volunteer" className="btn btn-outline-primary btn-lg" style={{ borderColor: '#01533b', color: '#01533b' }}>
                  Volunteer
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row">
                {randomCat && (
                  <div className="col-md-6 mb-3">
                    <div className="card h-100 shadow-sm">
                      <img src={randomCat.url} className="card-img-top" alt="Random Cat" style={{ height: '200px', objectFit: 'cover' }} />
                      <div className="card-body text-center">
                        <h6 className="card-title" style={{ fontFamily: 'Poppins, sans-serif' }}>Featured Cat</h6>
                        <Link to="/pets/cats" className="btn btn-sm btn-outline-primary">
                          View All Cats
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
                {randomDog && (
                  <div className="col-md-6 mb-3">
                    <div className="card h-100 shadow-sm">
                      <img src={randomDog.url} className="card-img-top" alt="Random Dog" style={{ height: '200px', objectFit: 'cover' }} />
                      <div className="card-body text-center">
                        <h6 className="card-title" style={{ fontFamily: 'Poppins, sans-serif' }}>Featured Dog</h6>
                        <Link to="/pets/dogs" className="btn btn-sm btn-outline-primary">
                          View All Dogs
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Pets Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontFamily: 'Cinzel, sans-serif', fontWeight: 500, color: '#01533b' }}>
              Recently Added Pets
            </h2>
            <p style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
              Meet some of our newest friends looking for homes
            </p>
          </div>

          <div className="row">
            {latestPets.map((pet) => (
              <div key={pet.id} className="col-lg-3 col-md-6 mb-4">
                <div className="card h-100 shadow-sm">
                  {pet.filename ? (
                    <img 
                      src={`http://localhost:5000/uploads/${pet.id}/${pet.filename}`} 
                      className="card-img-top" 
                      alt={pet.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div 
                      className="card-img-top d-flex align-items-center justify-content-center bg-light"
                      style={{ height: '200px' }}
                    >
                      <span style={{ fontFamily: 'Poppins, sans-serif', color: '#999' }}>No Photo</span>
                    </div>
                  )}
                  <div className="card-body">
                    <h5 className="card-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>
                      {pet.name}
                    </h5>
                    <p className="card-text" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', color: '#666' }}>
                      {pet.breed} • {pet.age} • {pet.gender}
                    </p>
                    <p className="card-text" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem', color: '#999' }}>
                      {pet.description?.substring(0, 100)}...
                    </p>
                  </div>
                  <div className="card-footer bg-transparent">
                    <Link 
                      to={`/pets/${pet.animal.toLowerCase()}s/${pet.id}`}
                      className="btn btn-primary btn-sm w-100"
                      style={{ backgroundColor: '#01533b', borderColor: '#01533b' }}
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {latestPets.length === 0 && (
            <div className="text-center py-5">
              <p style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
                No pets available at the moment. Check back soon!
              </p>
            </div>
          )}

          <div className="text-center mt-4">
            <Link to="/pets" className="btn btn-outline-primary">
              View All Pets
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5" style={{ backgroundColor: '#01533b' }}>
        <div className="container text-center">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h2 className="text-white mb-4" style={{ fontFamily: 'Cinzel, sans-serif', fontWeight: 500 }}>
                Make a Difference Today
              </h2>
              <p className="text-white-50 mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem' }}>
                Whether you're ready to adopt, want to volunteer, or support our mission through donations, 
                every action helps save lives and brings joy to families.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link to="/pets" className="btn btn-light btn-lg">
                  Adopt a Pet
                </Link>
                <Link to="/volunteer" className="btn btn-outline-light btn-lg">
                  Volunteer
                </Link>
                <Link to="/donate" className="btn btn-warning btn-lg">
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontFamily: 'Cinzel, sans-serif', fontWeight: 500, color: '#01533b' }}>
              Success Stories
            </h2>
            <p style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
              Read about some of our happy adoption stories
            </p>
          </div>

          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>
                    Luna's Journey
                  </h5>
                  <p className="card-text" style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
                    From a scared shelter cat to a beloved family member, Luna's transformation shows the power of love and patience.
                  </p>
                  <Link to="/story1" className="btn btn-outline-primary btn-sm">
                    Read Story
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>
                    Max's Adventure
                  </h5>
                  <p className="card-text" style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
                    This energetic golden retriever found his perfect match with an active family who loves hiking.
                  </p>
                  <Link to="/story2" className="btn btn-outline-primary btn-sm">
                    Read Story
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>
                    Bella's New Beginning
                  </h5>
                  <p className="card-text" style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
                    After months in foster care, Bella finally found her forever home with a loving elderly couple.
                  </p>
                  <Link to="/story3" className="btn btn-outline-primary btn-sm">
                    Read Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;