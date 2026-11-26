
import clinicImage from "../assets/images/clinic.jpg";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="about-image-wrapper">
              <img src={clinicImage} alt="Dental clinic" />

              <div className="about-image-label">
                <i className="bi bi-heart-fill"></i>
                Your Smile, Our Care
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <span className="section-label">ABOUT OUR CLINIC</span>

            <h2 className="section-title">
              Making Every Smile
              <span> Beautiful & Healthy</span>
            </h2>

            <p className="section-description">
              At Dr. Soniya Dental Care, we believe that every smile deserves
              attention and care. Our goal is to provide a comfortable dental
              experience with personalised treatment.
            </p>

            <p className="section-description">
              From regular checkups to smile enhancement, we aim to make your
              dental visits comfortable and stress-free.
            </p>

            <div className="about-points">
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Patient-focused care
              </div>

              <div>
                <i className="bi bi-check-circle-fill"></i>
                Comfortable environment
              </div>

              <div>
                <i className="bi bi-check-circle-fill"></i>
                Personalised treatment
              </div>
            </div>

            <a href="#contact" className="btn custom-btn mt-3">
              Know More <i className="bi bi-arrow-right ms-2"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
