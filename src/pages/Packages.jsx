import PackageCard from "../components/PackageCard";
import { packages } from "../services/api";
import "../styles/packages.css";

function Packages() {
  return (
    <section className="packages-page">
      <div className="packages-header">
        <h1>Travel Packages</h1>
        <p>
          Choose the perfect travel package for your next adventure.
        </p>
      </div>

      <div className="packages-grid">
        {packages.map((packageData) => (
          <PackageCard
            key={packageData.id}
            packageData={packageData}
          />
        ))}
      </div>
    </section>
  );
}

export default Packages;