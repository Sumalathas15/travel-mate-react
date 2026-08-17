import PackageDetails from "./pages/PackageDetails";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import DestinationLayout from "./layouts/DestinationLayout";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Domestic from "./pages/Domestic";
import International from "./pages/International";
import Packages from "./pages/Packages";
import Bookings from "./pages/Bookings";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {/* Destination Routes */}
        <Route
          path="destinations/:id"
          element={<DestinationDetails />}
        />

        <Route path="destinations" element={<DestinationLayout />}>
          <Route index element={<Destinations />} />
          <Route path="domestic" element={<Domestic />} />
          <Route path="international" element={<International />} />
        </Route>

        {/* Package Routes */}
        <Route path="packages" element={<Packages />} />
        <Route
          path="packages/:id"
          element={<PackageDetails />}
        />

        {/* Other Routes */}
        <Route path="bookings" element={<Bookings />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;