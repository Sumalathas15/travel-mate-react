import { useState } from "react";
import DestinationCard from "../components/DestinationCard";
import destinations from "../services/api";
import "../styles/destinations.css";

function Destinations() {
  const [filter, setFilter] = useState("all");

  const filteredDestinations =
    filter === "all"
      ? destinations
      : destinations.filter(
          (destination) => destination.type === filter
        );

  return (
    <div className="destinations-page">
      <section className="destinations-header">
        <h1>Explore Destinations</h1>

        <p>
          Discover beautiful places and plan your next unforgettable journey.
        </p>

        <div className="filter-buttons">
          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("domestic")}>
            Domestic
          </button>

          <button onClick={() => setFilter("international")}>
            International
          </button>
        </div>
      </section>

      <section className="destinations-grid">
        {filteredDestinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </section>
    </div>
  );
}

export default Destinations;