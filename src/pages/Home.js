import React from 'react';
import { Link } from 'react-router-dom';
import PetCard from '../components/PetCard';

const Home = () => {
  // Sample data for featured pets (in a real app, this would come from an API)
  const featuredPets = [
    {
      id: 1,
      name: "Buddy",
      type: "dog",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
      breed: "Golden Retriever"
    },
    {
      id: 2,
      name: "Luna",
      type: "cat",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop",
      breed: "Persian"
    },
    {
      id: 3,
      name: "Max",
      type: "dog",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
      breed: "Labrador"
    },
    {
      id: 4,
      name: "Whiskers",
      type: "cat",
      image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop",
      breed: "Maine Coon"
    },
    {
      id: 5,
      name: "Rocky",
      type: "dog",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop",
      breed: "German Shepherd"
    }
  ];

  // Sample breed data
  const dogBreed = {
    name: "Golden Retriever",
    temperament: "Friendly, Intelligent, Devoted",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop"
  };

  const catBreed = {
    name: "British Shorthair",
    temperament: "Calm, Easy-going, Affectionate",
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop"
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <div 
        className="jumbotron"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop')`,
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="hero-title display-4 mb-4">
                Find your new <span className="hero-accent">best friend</span> today
              </h1>
              <p className="hero-subtitle lead mb-4">
                or help someone else find one
              </p>
              <div className="hero-actions">
                <Link 
                  to="/pets" 
                  className="btn btn-primary btn-lg me-3"
                  role="button"
                >
                  Browse Pets
                </Link>
                <Link 
                  to="/about" 
                  className="btn btn-outline-light btn-lg"
                  role="button"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Pets Section */}
      <section id="new-pets" className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2 className="mb-5">
                <span style={{color: 'black'}}>New pets available for </span>
                <span style={{color: 'var(--pistachio)', fontWeight: 'bold'}}>adoption</span>
              </h2>
            </div>
          </div>
          <div className="row">
            {featuredPets.map(pet => (
              <div key={pet.id} className="col-lg-2 col-md-4 col-sm-6 mb-4">
                <PetCard pet={pet} />
              </div>
            ))}
            <div className="col-lg-2 col-md-4 col-sm-6 mb-4">
              <Link to="/pets" className="text-decoration-none">
                <div className="card text-center h-100">
                  <div className="card-img-top d-flex align-items-center justify-content-center" style={{minHeight: '230px', backgroundColor: 'var(--pet-bg)'}}>
                    <i className="fas fa-plus-circle" style={{fontSize: '4rem', color: 'var(--pistachio)'}}></i>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">View all pets</h5>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Breed Information Section */}
      <section id="resources" className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="breed-info text-center">
                <h2 className="mb-4">Dog breeds</h2>
                <h4 className="mb-3">{dogBreed.name}</h4>
                <p className="mb-4">{dogBreed.temperament}</p>
                <div className="breed-image">
                  <img 
                    src={dogBreed.image} 
                    alt={dogBreed.name}
                    className="img-fluid index-img rounded"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="breed-info text-center">
                <h2 className="mb-4">Cat breeds</h2>
                <h4 className="mb-3">{catBreed.name}</h4>
                <p className="mb-4">{catBreed.temperament}</p>
                <div className="breed-image">
                  <img 
                    src={catBreed.image} 
                    alt={catBreed.name}
                    className="img-fluid index-img rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">Our Services</h2>
              <p className="section-subtitle">How we help pets find their forever homes</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="service-card">
                <div className="card-icon mb-3">
                  <i className="fas fa-heart"></i>
                </div>
                <h3 className="card-title">Pet Adoption</h3>
                <p className="card-text">Connect loving families with pets in need of homes through our comprehensive adoption program.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="service-card">
                <div className="card-icon mb-3">
                  <i className="fas fa-user-md"></i>
                </div>
                <h3 className="card-title">Health Care</h3>
                <p className="card-text">All our pets receive proper medical care, vaccinations, and health screenings before adoption.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="service-card">
                <div className="card-icon mb-3">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3 className="card-title">Training Support</h3>
                <p className="card-text">We provide training resources and support to ensure successful pet-family relationships.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta section-padding" style={{backgroundColor: 'var(--pistachio)'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="text-white mb-4">Ready to Make a Difference?</h2>
              <p className="text-white mb-4 lead">
                Whether you're looking to adopt a new family member or want to help pets in need, 
                every action makes a difference in a pet's life.
              </p>
              <div className="cta-actions">
                <Link to="/pets" className="btn btn-outline-light btn-lg me-3">
                  Adopt Now
                </Link>
                <Link to="/contact" className="btn btn-white btn-lg">
                  Volunteer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;