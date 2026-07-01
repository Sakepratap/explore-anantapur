import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext } from '../context/TourContext'

export default function IskconModel({
  position
}) {

  const { scene } =
    useGLTF(
      '/models/iskcon-temple.glb'
    )

  const {
    setFocusedLandmark
  } = useContext(
    TourContext
  )

  return (
    <primitive
      object={scene}
      scale={30}
      position={position}
      rotation={[0, Math.PI, 0]}
      
      onClick={() =>
        setFocusedLandmark(
          'ISKCON'
        )
      }
    />
  )
}