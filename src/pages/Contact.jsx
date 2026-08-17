import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields.");
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          Have questions or need help planning your trip? We'd love to hear
          from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch 📩</h2>

          <p>
            Our TravelMate team is here to help you with your travel plans,
            packages, and booking-related questions.
          </p>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Bangalore, Karnataka, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <div>
              <h3>Email</h3>
              <p>support@travelmate.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🕐</span>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday, 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit">Send Message ✈️</button>

            {submitted && (
              <p className="success-message">
                ✅ Thank you! Your message has been submitted successfully.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;