import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=400&fit=crop')`,
        minHeight: '50vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">About Pawnics</h1>
              <p className="text-white lead">
                Connecting hearts, changing lives, one paw at a time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <h2 className="mb-4">Our Mission</h2>
              <p className="lead mb-4">
                At Pawnics, we believe every pet deserves a loving home and every family deserves the joy of a furry companion.
              </p>
              <p className="mb-4">
                Founded in 2020, we've dedicated ourselves to bridging the gap between pets in need and families ready to love them. Our comprehensive approach includes rescue operations, veterinary care, behavioral training, and ongoing support for adoptive families.
              </p>
              <p>
                We work tirelessly to ensure that each match we make is perfect, taking into account the unique needs of both pets and families to create lasting, loving relationships.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="about-img image-zoom-effect">
                <img 
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=400&fit=crop" 
                  alt="Our mission"
                  className="img-fluid rounded shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section-padding bg-light">
        <div className="container">
          <div className="row text-center">
            <div className="col-12 mb-5">
              <h2>Our Impact</h2>
              <p className="lead">Making a difference in the lives of pets and families</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 mb-2" style={{color: 'var(--pistachio)'}}>500+</h3>
                <h5>Successful Adoptions</h5>
                <p>Happy pets in loving homes</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 mb-2" style={{color: 'var(--pistachio)'}}>50+</h3>
                <h5>Volunteer Hours Weekly</h5>
                <p>Dedicated community support</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 mb-2" style={{color: 'var(--pistachio)'}}>98%</h3>
                <h5>Success Rate</h5>
                <p>Long-term happy placements</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-item">
                <h3 className="display-4 mb-2" style={{color: 'var(--pistachio)'}}>24/7</h3>
                <h5>Support Available</h5>
                <p>Always here for our families</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team section-padding">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2>Our Team</h2>
              <p className="lead">Meet the passionate people behind Pawnics</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-5">
              <div className="team-member text-center">
                <div className="member-photo mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face" 
                    alt="Sarah Johnson"
                    className="img-fluid rounded-circle"
                    style={{width: '200px', height: '200px', objectFit: 'cover'}}
                  />
                </div>
                <h4>Sarah Johnson</h4>
                <p className="text-muted">Founder & Director</p>
                <p>Sarah started Pawnics with a dream to connect every pet with their perfect family. Her background in veterinary science and passion for animal welfare drives our mission forward.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-5">
              <div className="team-member text-center">
                <div className="member-photo mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" 
                    alt="Dr. Michael Chen"
                    className="img-fluid rounded-circle"
                    style={{width: '200px', height: '200px', objectFit: 'cover'}}
                  />
                </div>
                <h4>Dr. Michael Chen</h4>
                <p className="text-muted">Head Veterinarian</p>
                <p>Dr. Chen ensures all our pets receive the best medical care. With 15 years of experience, he's dedicated to preparing our pets for healthy, happy lives in their new homes.</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-5">
              <div className="team-member text-center">
                <div className="member-photo mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face" 
                    alt="Emily Rodriguez"
                    className="img-fluid rounded-circle"
                    style={{width: '200px', height: '200px', objectFit: 'cover'}}
                  />
                </div>
                <h4>Emily Rodriguez</h4>
                <p className="text-muted">Adoption Coordinator</p>
                <p>Emily works closely with families to find their perfect match. Her intuitive understanding of both pets and people has led to countless successful adoptions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2>Our Values</h2>
              <p className="lead">The principles that guide everything we do</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="value-item text-center">
                <div className="value-icon mb-3">
                  <i className="fas fa-heart" style={{fontSize: '3rem', color: 'var(--pistachio)'}}></i>
                </div>
                <h4>Compassion</h4>
                <p>We treat every pet and person with kindness, understanding, and respect. Compassion is at the heart of everything we do.</p>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="value-item text-center">
                <div className="value-icon mb-3">
                  <i className="fas fa-shield-alt" style={{fontSize: '3rem', color: 'var(--pistachio)'}}></i>
                </div>
                <h4>Responsibility</h4>
                <p>We take our role as guardians seriously, ensuring every pet receives proper care and finds the right home.</p>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="value-item text-center">
                <div className="value-icon mb-3">
                  <i className="fas fa-hands-helping" style={{fontSize: '3rem', color: 'var(--pistachio)'}}></i>
                </div>
                <h4>Community</h4>
                <p>We believe in the power of community to transform lives. Together, we can give every pet the love they deserve.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;