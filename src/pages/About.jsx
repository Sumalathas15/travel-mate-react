import "../styles/about.css";

function About() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <h1>About TravelMate</h1>
        <p>
          Your trusted companion for discovering beautiful destinations
          and creating unforgettable journeys.
        </p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h2>Explore. Discover. Travel. ✈️</h2>

          <p>
            TravelMate is a travel platform designed to make your journey
            planning simple, exciting, and memorable.
          </p>

          <p>
            From relaxing beaches and beautiful hill stations to exciting
            international destinations, TravelMate helps you discover places
            that are perfect for your next adventure.
          </p>

          <p>
            Whether you're travelling with family, friends, or exploring
            the world on your own, we're here to help you plan your perfect
            trip.
          </p>
        </div>

        <div className="about-card">
          <h3>Why TravelMate?</h3>

          <div className="about-feature">
            <span>🌍</span>
            <div>
              <h4>Beautiful Destinations</h4>
              <p>Discover amazing places around the world.</p>
            </div>
          </div>

          <div className="about-feature">
            <span>💰</span>
            <div>
              <h4>Affordable Packages</h4>
              <p>Find packages that suit your travel budget.</p>
            </div>
          </div>

          <div className="about-feature">
            <span>🧳</span>
            <div>
              <h4>Easy Planning</h4>
              <p>Plan your trip easily in just a few steps.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <h2>Start Your Journey With Us ✨</h2>
        <p>
          Your next adventure is waiting. Discover a destination and make
          memories that last a lifetime.
        </p>
      </div>
    </section>
  );
}

export default About;