import { landmarks } from '../data/landmarks'
import useActiveSection from '../hooks/useActiveSection'
import RouteBike from './RouteBike'
import RouteProgress
from './RouteProgress'

function RouteMap() {

  const activeSection =
    useActiveSection()

  return (
    <div className="route-map">
        <RouteProgress />
         <RouteBike />
      <h3>🗺️ Route</h3>

      {
        landmarks.map((place) => (
          <div
  key={place.name}
  className={
    activeSection === place.name
      ? 'route-item active'
      : 'route-item'
  }
  onClick={() => {

    const sections =
      document.querySelectorAll('.landmark')

    const index =
      landmarks.findIndex(
        item => item.name === place.name
      )

    if (sections[index]) {

      sections[index].scrollIntoView({
        behavior: 'smooth'
      })

    }

  }}
>
  📍 {place.name}
</div>
        ))
      }
    </div>
  )
}

export default RouteMap