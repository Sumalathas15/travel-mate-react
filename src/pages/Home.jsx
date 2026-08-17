import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <section className="home-page">

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Explore the World with TravelMate</h1>

          <p>
            Discover beautiful destinations, exciting travel packages,
            and plan your perfect journey with us.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations">
              Explore Destinations
            </Link>

            <Link to="/packages">
              View Packages
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose TravelMate */}
      <section className="why-choose">
        <h2>Why Choose TravelMate?</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h3>🌍 Amazing Destinations</h3>
            <p>
              Explore beautiful destinations and discover new
              places around the world.
            </p>
          </div>

          <div className="feature-card">
            <h3>💰 Affordable Packages</h3>
            <p>
              Find exciting travel packages at prices that fit
              your budget.
            </p>
          </div>

          <div className="feature-card">
            <h3>🛫 Easy Booking</h3>
            <p>
              Plan your trip and book your favourite package
              easily with TravelMate.
            </p>
          </div>

        </div>
      </section>

      {/* Popular Destinations */}
      <section className="popular-destinations">
        <h2>Popular Destinations</h2>

        <div className="destinations-grid">

          {/* Bali */}
          <div className="destination-card">
            <div className="destination-image bali">
              <h3>Bali</h3>
            </div>

            <p>
              Experience beautiful beaches, temples and tropical vibes.
            </p>
          </div>

          {/* Paris */}
          <div className="destination-card">
            <div className="destination-image paris">
              <h3>Paris</h3>
            </div>

            <p>
              Discover the city of love, art, culture and amazing cuisine.
            </p>
          </div>

          {/* Dubai */}
          <div className="destination-card">
            <div className="destination-image dubai">
              <h3>Dubai</h3>
            </div>

            <p>
              Enjoy luxury, adventure and unforgettable experiences.
            </p>
          </div>

        </div>
      </section>

    </section>
  );
}

export default Home;