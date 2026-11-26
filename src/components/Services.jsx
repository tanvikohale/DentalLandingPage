const services = [
  {
    icon: "bi-emoji-smile",
    title: "Teeth Cleaning",
    description: "Professional cleaning to maintain oral hygiene and healthy teeth."
  },
  {
    icon: "bi-stars",
    title: "Teeth Whitening",
    description: "Treatment options to help improve the appearance of your smile."
  },
  {
    icon: "bi-shield-check",
    title: "Dental Checkup",
    description: "Regular dental examinations to help maintain healthy teeth."
  },
  {
    icon: "bi-bandaid",
    title: "Root Canal",
    description: "Treatment for infected or damaged tooth pulp."
  },
  {
    icon: "bi-tooth",
    title: "Dental Filling",
    description: "Restore teeth affected by cavities and minor damage."
  },
  {
    icon: "bi-clipboard2-pulse",
    title: "Tooth Extraction",
    description: "Dental evaluation and extraction when required."
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="text-center section-heading">
          <span className="section-label">OUR SERVICES</span>
          <h2 className="section-title">
            Complete Care For <span>Your Smile</span>
          </h2>
          <p className="section-description">
            Explore our dental care services designed around your needs.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="service-card">
                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>

                <h4>{service.title}</h4>
                <p>{service.description}</p>

                <a href="#appointment">
                  Book Now <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;