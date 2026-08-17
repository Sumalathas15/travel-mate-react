import { Link } from "react-router-dom";

function PackageCard({ packageData }) {
  return (
    <div className="package-card">
      <img
        src={packageData.image}
        alt={packageData.name}
      />

      <div className="package-card-content">
        <h3>{packageData.name}</h3>

        <p>{packageData.destination}</p>

        <p>⏱ {packageData.duration}</p>

        <p>Starting from ₹{packageData.price}</p>

        <p>{packageData.description}</p>

        <Link to={`/packages/${packageData.id}`}>
          View Package
        </Link>
      </div>
    </div>
  );
}

export default PackageCard;