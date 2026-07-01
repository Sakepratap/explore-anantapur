import { useGLTF, Text }
from '@react-three/drei'

import {
  useState,
  useEffect,
  useContext
} from 'react'
import {
  TourContext
} from '../context/TourContext'

export default function TowerClockModel({
  position,isNight
}) {
    const [showLabel,
  setShowLabel] =
  useState(false)
  const [isHovered,
  setIsHovered] =
  useState(false)
  const {
  setFocusedLandmark
} = useContext(
  TourContext
)

  const { scene } =
    useGLTF('/models/tower-clock.glb')
        useEffect(() => {

  const interval =
    setInterval(() => {

      const bikeX =
        window.bikePosition || 0

      if (
        Math.abs(
          bikeX - position[0]
        ) < 5
      ) {
        setShowLabel(true)
      } else {
        setShowLabel(false)
      }

    }, 200)

  return () =>
    clearInterval(interval)

}, [position])


  return (
  <group>
 <pointLight
  position={[
    position[0],
    position[1] + 15,
    position[2]
  ]}
  intensity={
    isNight ? 6 : 0
  }
  color="#ffcc00"
  distance={40}
/>
    <primitive
      object={scene}
      position={position}
      scale={30}
      
       onPointerOver={() =>
    setIsHovered(true)
    

  }
  
  onPointerOut={() =>
    setIsHovered(false)
  }
 onClick={() => {

  console.log(
    'Tower clicked'
  )

  setFocusedLandmark(
    null
  )

  setTimeout(() => {

    setFocusedLandmark(
      'Tower Clock'
    )

  }, 50)

}}
    />

    {
      (showLabel || isHovered)  &&(

        <Text
          position={[
            position[0],
            position[1] + 15,
            position[2]
          ]}
          fontSize={2}
          color="#ffd700"
          outlineColor="black"
outlineWidth={0.05}
        >
          Tower Clock
        </Text>

      )
    }
    

  </group>
)
}