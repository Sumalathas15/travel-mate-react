import { Link, Outlet } from 'react-router-dom'

function DestinationLayout() {
  return (
    <section>
      <h1>Explore Destinations</h1>

      <nav>
        <Link to="/destinations">All</Link>
        {' | '}
        <Link to="/destinations/domestic">Domestic</Link>
        {' | '}
        <Link to="/destinations/international">International</Link>
      </nav>

      <hr />

      <Outlet />
    </section>
  )
}

export default DestinationLayout 