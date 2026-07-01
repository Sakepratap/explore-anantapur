import { useContext } from 'react'
import { TourContext } from '../context/TourContext'

export default function GPSMiniMap() {

  const {
    currentLandmark
  } = useContext(TourContext)
const landmarks = [
  'PVKK',
  'Rudrampeta',
  'Ambedkar Flyover',
  'Govt Hospital',
  'Tower Clock',
  'ISKCON',
  'DMart'
]

  const currentIndex =
    landmarks.indexOf(
      currentLandmark
    )

  return (
    <div className="gps-map">

      <h3>🗺️ GPS Map</h3>

      <div className="gps-road">

        {landmarks.map(
          (place, index) => (

          <div
            key={place}
            className="gps-point"
          >

            <div
              className={
                index <= currentIndex
                  ? 'point active'
                  : 'point'
              }
            >
              ●
            </div>

            <div className="label">
              {place}
            </div>

          </div>

        ))}
      </div>

      {
        currentIndex >= 0 && (
          <div
            className="bike-marker"
            style={{
              left:
  `${
    (currentIndex /
      (landmarks.length - 1))
      * 100
  }%`
            }}
          >
            🏍️
          </div>
        )
      }

    </div>
  )
}