import doctorImage from "../assets/images/doctor.jpg";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <span className="hero-tag">
              <i className="bi bi-stars"></i> Your Smile, Our Priority
            </span>

            <h1>
              A Healthy Smile
              <span> Starts Here.</span>
            </h1>

            <p>
              Experience comfortable and personalised dental care.
              We are here to help you achieve a healthy and confident smile.
            </p>

            <div className="hero-buttons">
              <a href="#appointment" className="btn custom-btn">
                Book Appointment <i className="bi bi-arrow-right"></i>
              </a>

              <a href="#services" className="btn secondary-btn">
                Explore Services
              </a>
            </div>

            <div className="hero-features">
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Personalised Care
              </div>
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Patient Comfort
              </div>
            </div>
          </div>

          <div className="col-lg-6 hero-image-wrapper">
            <div className="hero-image-bg"></div>
            <img
              src={doctorImage}
              alt="Dr. Soniya"
              className="hero-image"
            />

            <div className="hero-floating-card">
              <i className="bi bi-heart-pulse-fill"></i>
              <div>
                <strong>Your Smile Matters</strong>
                <small>Care with confidence</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;