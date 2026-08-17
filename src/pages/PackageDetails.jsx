import { Link, useParams } from "react-router-dom";
import { packages } from "../services/api";
import "../styles/packages.css";

function PackageDetails() {
  const { id } = useParams();

  const packageData = packages.find(
    (item) => item.id === Number(id)
  );

  if (!packageData) {
    return (
      <section className="package-details">
        <h2>Package Not Found</h2>

        <Link to="/packages">
          ← Back to Packages
        </Link>
      </section>
    );
  }

  return (
    <section className="package-details">

      <img
        className="package-details-image"
        src={packageData.image}
        alt={packageData.name}
      />

      <div className="package-details-content">

        <h1>{packageData.name}</h1>

        <h3>📍 {packageData.destination}</h3>

        <p>⏱️ {packageData.duration}</p>

        <p>{packageData.description}</p>

        <h2>₹{packageData.price}</h2>

        <div className="package-details-buttons">
          <Link to={`/bookings?package=${packageData.id}`}>
  Book This Package
</Link>

          <Link to="/packages">
            ← Back to Packages
          </Link>
        </div>

      </div>

    </section>
  );
}

export default PackageDetails;