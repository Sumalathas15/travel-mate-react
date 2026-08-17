import { Link, useParams } from "react-router-dom";
import destinations from "../services/api";
import "../styles/DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="destination-details">
        <h2>Destination Not Found</h2>

        <Link to="/destinations">
          ← Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="destination-details">
      <img
        src={destination.image}
        alt={destination.name}
        className="destination-details-image"
      />

      <div className="destination-details-content">
        <h1>{destination.name}</h1>

        <h3>📍 {destination.country}</h3>

        <p className="destination-description">
          {destination.description}
        </p>

        <p className="destination-price">
          Starting from ₹{destination.price}
        </p>

        <div className="destination-actions">
          <Link to="/bookings">
            Book This Destination ✈️
          </Link>

          <Link to="/destinations">
            ← Back to Destinations
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DestinationDetails;