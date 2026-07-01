import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext } from '../context/TourContext'

export default function RudrampetaModel({
  position
}) {

  const { scene } =
    useGLTF(
      '/models/rudrampeta-bypass.glb'
    )

  const {
    setFocusedLandmark
  } = useContext(
    TourContext
  )

  return (
    <primitive
      object={scene}
      position={position}
      rotation={[0, Math.PI / 2, 0]}
      scale={30}
      onClick={() =>
        setFocusedLandmark(
          'Rudrampeta'
        )
      }
    />
  )
}