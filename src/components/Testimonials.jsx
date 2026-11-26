const testimonials = [
  {
    name: "Patient Review 01",
    text: "Add genuine patient feedback here after receiving their permission.",
    icon: "bi-person-circle"
  },
  {
    name: "Patient Review 02",
    text: "Share a real patient experience to help visitors understand your care.",
    icon: "bi-person-circle"
  },
  {
    name: "Patient Review 03",
    text: "Display authentic feedback from patients who have visited the clinic.",
    icon: "bi-person-circle"
  }
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="text-center section-heading">
          <span className="section-label">PATIENT EXPERIENCES</span>
          <h2 className="section-title">
            What Our <span>Patients Say</span>
          </h2>
        </div>

        <div className="row g-4 mt-4">
          {testimonials.map((item, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>

                <p>"{item.text}"</p>

                <div className="testimonial-user">
                  <i className={`bi ${item.icon}`}></i>
                  <strong>{item.name}</strong>
                </div>

                <small className="text-muted">Sample content — replace before publishing</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;