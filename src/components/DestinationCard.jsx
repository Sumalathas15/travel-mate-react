import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-card-content">
        <h3>{destination.name}</h3>

        <p>{destination.country}</p>

        <p>{destination.description}</p>

        <p>
          Starting from ₹{destination.price}
        </p>

        <Link to={`/destinations/${destination.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;