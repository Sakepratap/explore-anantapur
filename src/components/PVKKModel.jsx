import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext }
from '../context/TourContext'




export default function PVKKModel({
  position
}) {
const {
  setFocusedLandmark
} = useContext(
  TourContext
)
  const { scene } =
    useGLTF(
      '/models/pvkk.glb'
    )

 return (

  
    <primitive
      object={scene}
      position={position}
      scale={20}
    />


)
}