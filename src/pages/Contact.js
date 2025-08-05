import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the form data to a server
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&h=400&fit=crop')`,
        minHeight: '40vh'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="text-white display-4 mb-4">Contact Us</h1>
              <p className="text-white lead">
                We'd love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="contact-content section-padding">
        <div className="container">
          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8 mb-5 mb-lg-0">
              <div className="contact-form">
                <h2 className="mb-4">Send us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="name" className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <select
                      className="form-control"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="adoption">Pet Adoption Inquiry</option>
                      <option value="volunteer">Volunteer Opportunities</option>
                      <option value="donation">Donation Information</option>
                      <option value="general">General Question</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="6"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-lg-4">
              <div className="contact-info">
                <h3 className="mb-4">Get in Touch</h3>
                
                <div className="contact-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="contact-icon me-3">
                      <i className="fas fa-map-marker-alt" style={{color: 'var(--pistachio)', fontSize: '1.5rem'}}></i>
                    </div>
                    <div>
                      <h5>Address</h5>
                      <p className="mb-0">
                        123 Pet Paradise Lane<br />
                        Animal City, AC 12345<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="contact-icon me-3">
                      <i className="fas fa-phone" style={{color: 'var(--pistachio)', fontSize: '1.5rem'}}></i>
                    </div>
                    <div>
                      <h5>Phone</h5>
                      <p className="mb-0">
                        <a href="tel:+1234567890">(123) 456-7890</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="contact-icon me-3">
                      <i className="fas fa-envelope" style={{color: 'var(--pistachio)', fontSize: '1.5rem'}}></i>
                    </div>
                    <div>
                      <h5>Email</h5>
                      <p className="mb-0">
                        <a href="mailto:hello@pawnics.com">hello@pawnics.com</a><br />
                        <a href="mailto:adopt@pawnics.com">adopt@pawnics.com</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-item mb-4">
                  <div className="d-flex align-items-start">
                    <div className="contact-icon me-3">
                      <i className="fas fa-clock" style={{color: 'var(--pistachio)', fontSize: '1.5rem'}}></i>
                    </div>
                    <div>
                      <h5>Hours</h5>
                      <p className="mb-0">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: 12:00 PM - 4:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="social-links mt-4">
                  <h5 className="mb-3">Follow Us</h5>
                  <div className="d-flex">
                    <a href="#" className="fa fa-facebook me-2" aria-label="Facebook"></a>
                    <a href="#" className="fa fa-twitter me-2" aria-label="Twitter"></a>
                    <a href="#" className="fa fa-instagram me-2" aria-label="Instagram"></a>
                    <a href="#" className="fa fa-whatsapp me-2" aria-label="WhatsApp"></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq section-padding bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2>Frequently Asked Questions</h2>
              <p className="lead">Quick answers to common questions</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="accordion" id="faqAccordion">
                <div className="accordion-item mb-3">
                  <h3 className="accordion-header" id="faq1">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                      What is the adoption process?
                    </button>
                  </h3>
                  <div id="collapse1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Our adoption process includes an application, meet and greet, home visit, and adoption finalization. We want to ensure the best match for both pet and family.
                    </div>
                  </div>
                </div>

                <div className="accordion-item mb-3">
                  <h3 className="accordion-header" id="faq2">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2">
                      What are the adoption fees?
                    </button>
                  </h3>
                  <div id="collapse2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Adoption fees vary by pet and include vaccinations, spaying/neutering, and microchipping. Contact us for specific information about the pet you're interested in.
                    </div>
                  </div>
                </div>

                <div className="accordion-item mb-3">
                  <h3 className="accordion-header" id="faq3">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3">
                      Can I volunteer at Pawnics?
                    </button>
                  </h3>
                  <div id="collapse3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body">
                      Yes! We welcome volunteers. Opportunities include pet care, adoption events, fundraising, and administrative support. Contact us to learn more about current volunteer needs.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;