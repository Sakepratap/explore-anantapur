import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext }
from '../context/TourContext'



export default function DMartModel({
  position
}) {
    const {
  setFocusedLandmark
} = useContext(
  TourContext
)

  const { scene } =
    useGLTF(
      '/models/dmart.glb'
    )

return (

  <primitive
    object={scene}
    position={position}
    rotation={[0, Math.PI, 0]}
    scale={30}
  />

)

}