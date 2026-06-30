import useActiveSection from '../hooks/useActiveSection'
import { landmarks } from '../data/landmarks'
import Gallery from './Gallery'

function LandmarkInfo() {

  const activeSection = useActiveSection()

  const currentPlace =
    landmarks.find(
      item => item.name === activeSection
    )

  if (!currentPlace) return null

  return (
    <div className="info-panel">

      <h2>
        📍 {currentPlace.name}
      </h2>

      <p>
        {currentPlace.description}
      </p>
<Gallery
  images={currentPlace.gallery}
/>
      <ul>
        {
          currentPlace.facts?.map(
            (fact,index) => (
              <li key={index}>
                {fact}
              </li>
            )
          )
        }
      </ul>

    </div>
  )
}

export default LandmarkInfo