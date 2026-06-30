import { useContext } from 'react'
import { TourContext } from '../context/TourContext'

export default function LandmarkPopup() {

  const {
    focusedLandmark,
    setFocusedLandmark
  } = useContext(TourContext)

  const landmarkData = {

    'Tower Clock': {
      image: '/images/tower-clock.png',
      description: '🕰 One of the most famous landmarks in Anantapur.',
      location: '📍 Tower Clock Circle'
    },

    'DMart': {
      image: '/images/dmart.png',
      description: '🏬 Popular shopping destination for families.',
      location: '📍 Anantapur'
    },

    'Hospital': {
      image: '/images/govt-hospital.png',
      description: '🏥 Major healthcare center serving the city.',
      location: '🚑 Emergency Services Available'
    },

    'PVKK': {
      image: '/images/pvkk.png',
      description: '🎓 Premier educational institution in Anantapur.',
      location: '📍 PVKK Campus'
    },

    'Ambedkar Flyover': {
      image: '/images/ambedkar-flyover.png',
      description: '🌉 Important city flyover improving traffic flow.',
      location: '📍 Ambedkar Circle'
    }

  }

  if (!focusedLandmark) return null

  const landmark =
    landmarkData[focusedLandmark]

  return (

    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform:
          'translate(-50%, -50%)',

        background:
          'rgba(20,20,30,0.75)',
        

        backdropFilter:
          'blur(12px)',

        padding: '20px',

        borderRadius: '20px',

        zIndex: 999999,

        width: '450px',

        border:
          '1px solid rgba(255,215,0,0.3)',

        boxShadow:
          '0 0 30px rgba(255,215,0,0.25)',

        animation:
          'fadeIn 0.4s ease'
      }}
    >

      <img
        src={landmark?.image}
        alt={focusedLandmark}
        style={{
          width: '100%',
          height: '220px',
          objectFit: 'cover',
          borderRadius: '12px',
          marginBottom: '15px'
        }}
      />

      <h2
        style={{
          color: '#ffd700',
           fontSize: '2rem',
          marginBottom: '10px'
        }}
      >
        {focusedLandmark}
      </h2>

      <p
        style={{
          color: '#ffffff',
          lineHeight: '1.6'
        }}
      >
        {landmark?.description}
      </p>

      <p
        style={{
          color: '#cccccc',
          marginTop: '10px'
        }}
      >
        {landmark?.location}
      </p>

      <button
        onClick={() =>
          setFocusedLandmark(null)
        }
        style={{
          marginTop: '20px',
          width: '100%',
          padding: '12px',
          border: 'none',
          borderRadius: '10px',
          background: '#ffd700',
          color: '#000',
          fontWeight: 'bold',
          cursor: 'pointer'
        
        }}
      >
        Close
      </button>

    </div>

  )
}