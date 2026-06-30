import {
  useContext
} from 'react'

import {
  TourContext
} from '../context/TourContext'

function ArrivalPopup() {

  const {
    currentLandmark
  } = useContext(
    TourContext
  )

  if (!currentLandmark)
    return null

  return (
    <div
      className="arrival-popup"
    >
      <h2>
        📍 Arrived At
      </h2>

      <h3>
        {currentLandmark}
      </h3>
    </div>
  )
}

export default ArrivalPopup