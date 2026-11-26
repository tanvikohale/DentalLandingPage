function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="text-center section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="section-title">
            We're Here To <span>Help You</span>
          </h2>
          <p className="section-description">
            Have questions or need an appointment? Contact our clinic.
          </p>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-md-4">
            <div className="contact-card">
              <i className="bi bi-geo-alt-fill"></i>
              <h5>Our Location</h5>
              <p>Add your clinic's complete address here.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card">
              <i className="bi bi-telephone-fill"></i>
              <h5>Phone Number</h5>
              <p>Add your clinic's contact number here.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card">
              <i className="bi bi-envelope-fill"></i>
              <h5>Email Address</h5>
              <p>Add your clinic's email address here.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;