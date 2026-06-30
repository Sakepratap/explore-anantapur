import { useGLTF } from '@react-three/drei'
import { useContext } from 'react'
import { TourContext }
from '../context/TourContext'



export default function HospitalModel({
  position
}) {
const {
  setFocusedLandmark
} = useContext(
  TourContext
)
  const { scene } =
    useGLTF(
      '/models/govt-hospital.glb'
    )

 return (

    <primitive
      object={scene}
      position={position}
      scale={20}
    />

 
)
}