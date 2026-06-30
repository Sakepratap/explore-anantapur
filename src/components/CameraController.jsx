import { useFrame, useThree } from '@react-three/fiber'
import { useContext } from 'react'
import { TourContext } from '../context/TourContext'

export default function CameraController({
  droneMode,
  autoTour,
  tourIndexRef,
  TOUR_POINTS
}) {

  const { camera } = useThree()

  const {
    focusedLandmark
  } = useContext(
    TourContext
  )

  useFrame(() => {

    // Tower Clock Focus

   const landmarkPositions = {

  'Tower Clock': {
    x: 24,
    y: 8,
    z: 12,
    lookAtX: 24
  },

  'PVKK': {
    x: -2,
    y: 8,
    z: 12,
    lookAtX: -2
  },

  'Hospital': {
    x: 50,
    y: 12,
    z: 35,
    lookAtX: 50
  },

  'DMart': {
    x: 50,
    y: 15,
    z: 15,
    lookAtX: 50
  },

  'Ambedkar Flyover': {
    x: 16,
    y: 10,
    z: 15,
    lookAtX: 16
  }

}

if (
  focusedLandmark &&
  landmarkPositions[
    focusedLandmark
  ]
) {

  const target =
    landmarkPositions[
      focusedLandmark
    ]

  camera.position.x +=
    (
      target.x -
      camera.position.x
    ) * 0.05

  camera.position.y +=
    (
      target.y -
      camera.position.y
    ) * 0.05

  camera.position.z +=
    (
      target.z -
      camera.position.z
    ) * 0.05

  camera.lookAt(
    target.lookAtX,
    0,
    0
  )

  return
}
    // Auto Tour

    if (autoTour) {

      const target =
        TOUR_POINTS[
          tourIndexRef.current
        ]

      const angle =
        performance.now() * 0.0005

      const radius = 12

      camera.position.x =
        target.x +
        Math.cos(angle) * radius

      camera.position.y = 8

      camera.position.z =
        Math.sin(angle) * radius

      camera.lookAt(
        target.x,
        0,
        0
      )

      return
    }

    // Drone Mode

    if (droneMode) {

      camera.position.x +=
        (0 - camera.position.x) * 0.05

      camera.position.y +=
        (50 - camera.position.y) * 0.05

      camera.position.z +=
        (50 - camera.position.z) * 0.05

      camera.lookAt(
        20,
        0,
        0
      )

      return
    }

    // Ride View

    camera.position.x +=
      (15 - camera.position.x) * 0.05

    camera.position.y +=
      (6 - camera.position.y) * 0.05

    camera.position.z +=
      (12 - camera.position.z) * 0.05

    camera.lookAt(
      20,
      0,
      0
    )

  })

  return null
}