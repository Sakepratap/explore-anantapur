import useActiveSection from '../hooks/useActiveSection'
import { landmarks } from '../data/landmarks'

function RouteProgress() {

  const activeSection =
    useActiveSection()

  const currentIndex =
    landmarks.findIndex(
      item => item.name === activeSection
    )

  const progress =
    ((currentIndex + 1) /
      landmarks.length) * 100

  return (
    <div
      className="route-progress"
      style={{
        height: `${progress}%`
      }}
    />
  )
}

export default RouteProgress