import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { packages } from "../services/api";
import "../styles/forms.css";

function Bookings() {
  const [searchParams] = useSearchParams();
  const packageId = searchParams.get("package");

  const selectedPackage = packages.find(
    (item) => item.id === Number(packageId)
  );

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="container booking-form">
      <h1>Book Your Trip</h1>

      {selectedPackage && (
        <div className="selected-package">
          <h3>Selected Package</h3>
          <p>📦 {selectedPackage.name}</p>
          <p>📍 {selectedPackage.destination}</p>
          <p>⏱️ {selectedPackage.duration}</p>
          <p>💰 Starting from ₹{selectedPackage.price}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label>Destination</label>
          <input
            type="text"
            value={selectedPackage?.destination || ""}
            placeholder="Enter destination"
            readOnly={!!selectedPackage}
            required
          />
        </div>

        <div>
          <label>Travel Date</label>
          <input type="date" required />
        </div>

        <div>
          <label>Number of Travelers</label>
          <input
            type="number"
            min="1"
            placeholder="Number of travelers"
            required
          />
        </div>

        <button type="submit">
          Confirm Booking
        </button>
      </form>

      {submitted && (
        <div className="booking-success">
          <h2>Booking Confirmed! 🎉</h2>
          <p>
            Your travel booking has been submitted successfully.
          </p>
          <p>
            We will contact you soon with the booking details.
          </p>
        </div>
      )}
    </section>
  );
}

export default Bookings;
