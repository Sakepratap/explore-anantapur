import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext }
from '../context/TourContext'



export default function FlyoverModel({
  position
}) {
    const {
  setFocusedLandmark
} = useContext(
  TourContext
)

  const { scene } =
    useGLTF(
      '/models/ambedkar-flyover.glb'
    )

 return (

 
    <primitive
      object={scene}
      position={position}
      rotation={[0, Math.PI / 2, 0]}
      scale={20}
    />



)
}