
import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("Thank you! Your message has been received.");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  }

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <p className="gold-text">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </div>

      <div className="row g-5">
        <div className="col-md-5">
          <h3>Visit Our Restaurant</h3>
          <p><i className="bi bi-geo-alt gold-text"></i> Your City, Pakistan</p>
          <p><i className="bi bi-telephone gold-text"></i> +92 300 0000000</p>
          <p><i className="bi bi-envelope gold-text"></i> info@restaurant.com</p>
          <p><i className="bi bi-clock gold-text"></i> 12 PM - 11 PM</p>
        </div>

        <div className="col-md-7">
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              className="form-control mb-3"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              className="form-control mb-3"
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              className="form-control mb-3"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-3"
              rows="5"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button className="btn gold-btn" type="submit">
              SEND MESSAGE
            </button>

            {success && <p className="text-success mt-3">{success}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
