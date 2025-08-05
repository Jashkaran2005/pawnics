import React from 'react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Pet Adoption Fair",
      date: "2024-02-15",
      time: "10:00 AM - 4:00 PM",
      location: "Central Park Pavilion",
      description: "Join us for our monthly adoption fair featuring dozens of adorable pets looking for their forever homes.",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Puppy Training Workshop",
      date: "2024-02-22",
      time: "2:00 PM - 5:00 PM",
      location: "Pawnics Training Center",
      description: "Learn essential puppy training techniques from our professional trainers. Perfect for new pet parents!",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Pet Health & Wellness Seminar",
      date: "2024-03-01",
      time: "6:00 PM - 8:00 PM",
      location: "Community Center Auditorium",
      description: "Expert veterinarians will discuss pet nutrition, preventive care, and common health issues.",
      image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Volunteer Appreciation Day",
      date: "2024-03-08",
      time: "12:00 PM - 6:00 PM",
      location: "Pawnics Headquarters",
      description: "Celebrating our amazing volunteers with food, activities, and recognition for their dedication.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "Cat Socialization Meet",
      date: "2024-03-15",
      time: "1:00 PM - 4:00 PM",
      location: "Pawnics Cat Room",
      description: "Help our shy cats become more social while enjoying some feline therapy for yourself!",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Fundraising Gala",
      date: "2024-03-30",
      time: "7:00 PM - 11:00 PM",
      location: "Grand Ballroom Hotel",
      description: "Our annual fundraising gala featuring dinner, silent auction, and entertainment to support our mission.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=250&fit=crop"
    }
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=400&fit=crop')`,
        minHeight: '50vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">Upcoming Events</h1>
              <p className="text-white lead">
                Join our community events and help make a difference in the lives of pets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="events-list section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-5">
              <h2 className="text-center">Join Us at These Amazing Events</h2>
              <p className="text-center lead">
                Connect with fellow pet lovers and support our mission
              </p>
            </div>
          </div>
          
          <div className="row">
            {events.map(event => (
              <div key={event.id} className="col-lg-6 mb-5">
                <div className="event-card h-100 d-flex">
                  <div className="event-date me-4">
                    <div className="card-time">
                      <div className="month">
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                      </div>
                      <div className="date">
                        {new Date(event.date).getDate()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="event-content flex-grow-1">
                    <div className="event-meta mb-2">
                      <span className="card-subtitle">{formatDate(event.date)}</span>
                    </div>
                    
                    <h3 className="card-title mb-3">{event.title}</h3>
                    
                    <div className="event-details mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <i className="fas fa-clock me-2" style={{color: 'var(--pistachio)'}}></i>
                        <span>{event.time}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <i className="fas fa-map-marker-alt me-2" style={{color: 'var(--pistachio)'}}></i>
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    <p className="card-text mb-4">{event.description}</p>
                    
                    <button className="btn btn-primary">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter section-padding" style={{backgroundColor: 'var(--pistachio)'}}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="text-white mb-4">Stay Updated on Our Events</h2>
              <p className="text-white mb-4 lead">
                Subscribe to our newsletter to be the first to know about upcoming events, adoption opportunities, and community news.
              </p>
              <form className="newsletter-form d-flex flex-column flex-md-row gap-3 justify-content-center">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address"
                  style={{maxWidth: '300px'}}
                />
                <button type="submit" className="btn btn-white">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="past-events section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2>Past Event Highlights</h2>
              <p className="lead">Check out some of our recent successful events</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="highlight-card text-center">
                <img 
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=250&fit=crop" 
                  alt="Past event"
                  className="img-fluid rounded mb-3"
                />
                <h4>Winter Adoption Fair</h4>
                <p>Successfully found homes for 25 pets in one day!</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="highlight-card text-center">
                <img 
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop" 
                  alt="Past event"
                  className="img-fluid rounded mb-3"
                />
                <h4>Volunteer Training Day</h4>
                <p>Welcomed 30 new volunteers to our team!</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="highlight-card text-center">
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=250&fit=crop" 
                  alt="Past event"
                  className="img-fluid rounded mb-3"
                />
                <h4>Charity Run</h4>
                <p>Raised $15,000 for pet medical care!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;