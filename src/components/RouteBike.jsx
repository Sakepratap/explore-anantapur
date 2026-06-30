import useActiveSection from '../hooks/useActiveSection'
import { landmarks } from '../data/landmarks'

function RouteBike() {

  const activeSection = useActiveSection()

  const currentIndex =
    landmarks.findIndex(
      item => item.name === activeSection
    )

  return (
    <div
      className="route-bike"
      style={{
        top: `${100 + currentIndex * 34}px`
      }}
    >
      🏍️
    </div>
  )
}

export default RouteBike