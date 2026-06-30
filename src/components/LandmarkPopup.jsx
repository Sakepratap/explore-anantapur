import { useContext } from 'react'
import { TourContext }
from '../context/TourContext'

export default function LandmarkPopup() {

  const {
    focusedLandmark,
    setFocusedLandmark
  } = useContext(
    TourContext
  )

  if (!focusedLandmark)
    return null

  return (

    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform:
          'translate(-50%, -50%)',

        background: 'rgba(0,0,0,0.95)',

        padding: '25px',

        borderRadius: '12px',

        zIndex: 999999,

        width: '350px'
      }}
    >

      <h2
  style={{
    color: '#ffd700'
  }}
>
  {focusedLandmark}
</h2>
{
  focusedLandmark ===
  'Tower Clock' && (

    <img
      src="/images/tower-clock.png"
      alt="Tower Clock"
      style={{
        width: '90%',
        borderRadius: '5px',
        marginBottom: '5px'
      }}
    />

  )
}

      
  {
  focusedLandmark ===
  'Tower Clock' && (
    <>
      <p>🕰 Famous city landmark</p>
      <p>📍 Tower Clock Circle</p>
    </>
  )
}

{
  focusedLandmark ===
  'DMart' && (
    <>
      <p>🏬 Popular shopping destination</p>
      <p>📍 Anantapur</p>
    </>
  )
}

{
  focusedLandmark ===
  'Hospital' && (
    <>
      <p>🏥 Major healthcare center</p>
      <p>🚑 Emergency services</p>
    </>
  )
}

      <button
       onClick={() => {

  setFocusedLandmark(
    null
  )

}}
      >
        Close
      </button>

    </div>
  )
}