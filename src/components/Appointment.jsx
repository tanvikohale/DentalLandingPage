import { useState } from "react";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const appointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push(formData);

    localStorage.setItem("appointments", JSON.stringify(appointments));

    setSuccess("Your appointment request has been saved successfully!");

    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
      message: ""
    });
  };

  return (
    <section className="appointment-section" id="appointment">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <span className="section-label">BOOK YOUR VISIT</span>

            <h2 className="section-title">
              Let's Take Care Of
              <span> Your Smile</span>
            </h2>

            <p className="section-description">
              Schedule your dental visit by filling out the appointment
              request form. Our clinic can contact you to confirm the details.
            </p>

            <div className="appointment-info">
              <div><i className="bi bi-telephone-fill"></i> Contact the clinic</div>
              <div><i className="bi bi-calendar-check"></i> Choose your preferred date</div>
              <div><i className="bi bi-heart-pulse-fill"></i> Get personalised care</div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="appointment-card">
              <h3>Request An Appointment</h3>
              <p>Fill in your details below.</p>

              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      title="Enter a 10-digit phone number"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      name="service"
                      className="form-select"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Service</option>
                      <option>Teeth Cleaning</option>
                      <option>Teeth Whitening</option>
                      <option>Dental Checkup</option>
                      <option>Root Canal</option>
                      <option>Dental Filling</option>
                      <option>Tooth Extraction</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      name="message"
                      className="form-control"
                      rows="4"
                      placeholder="Your Message (Optional)"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn custom-btn w-100">
                      Submit Request <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Appointment;