import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, useContext } from 'react'
import { OrbitControls } from '@react-three/drei'
import { TourContext } from '../context/TourContext'

const landmarks = [
  { x: 0, name: 'PVKK' },
  { x: 8, name: 'Rudrampeta' },
  { x: 16, name: 'Ambedkar Flyover' },
  { x: 24, name: 'Tower Clock' },
  { x: 40, name: 'Tower Clock' }
]

export default function BikeModel() {

  const { scene } =
    useGLTF('/models/Motorcycle.glb')

  const bikeRef = useRef()

  const lastLandmarkRef =
    useRef('')


  const {
    setCurrentLandmark,
    setShowJourneyComplete
  } = useContext(
    TourContext
  )

  useFrame(() => {

    if (!bikeRef.current) return

    // Bike Movement
    bikeRef.current.position.x += 0.02
    window.bikePosition =
  bikeRef.current.position.x

    // Restart Journey
    if (bikeRef.current.position.x > 40) {

  setShowJourneyComplete(true)

  bikeRef.current.position.x = 0

  lastLandmarkRef.current = ''

}

    // Landmark Detection
    landmarks.forEach((place) => {

      if (

        Math.abs(
          bikeRef.current.position.x -
          place.x
        ) < 0.2 &&

        lastLandmarkRef.current !==
        place.name

      ) {

        lastLandmarkRef.current =
          place.name

        setCurrentLandmark(
          place.name
        )

      }

    })

    // Drone Camera Orbit

 

  })

  return (
    <primitive
      ref={bikeRef}
      object={scene}
      scale={0.20}
      position={[0, 0, 0]}
      rotation={[0, Math.PI / 2, 0]}
    />
  )
}