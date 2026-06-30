import { useState } from 'react'
import { Text } from '@react-three/drei'

export default function LandmarkWrapper({
  children,
  name,
  onClick
}) {

  const [hovered,
    setHovered] =
    useState(false)

  return (

    <group
      onPointerOver={() =>
        setHovered(true)
      }
      onPointerOut={() =>
        setHovered(false)
      }
      onClick={onClick}
    >

      {children}

      {
        hovered && (

          <Text
            position={[0, 20, 0]}
            fontSize={2}
            color="#ffd700"
            outlineColor="black"
            outlineWidth={0.05}
          >
            {name}
          </Text>

        )
      }

    </group>

  )
}