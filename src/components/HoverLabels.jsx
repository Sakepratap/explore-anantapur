import { useState } from 'react'
import { Text } from '@react-three/drei'

function HoverSpot({
  position,
  name
}) {

  const [hovered,
    setHovered] =
    useState(false)

  return (
    <group>

      <mesh
        position={position}
        onPointerOver={() =>
          setHovered(true)
        }
        onPointerOut={() =>
          setHovered(false)
        }
      >
        <boxGeometry
          args={[10,20,10]}
        />

        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

      {
        hovered && (

          <Text
            position={[
              position[0],
              position[1] + 15,
              position[2]
            ]}
            fontSize={2}
            color="yellow"
          >
            {name}
          </Text>

        )
      }

    </group>
  )
}

export default function HoverLabels() {

  return (
    <>

      <HoverSpot
        position={[-30, 5, 15]}
        name="PVKK"
      />

      <HoverSpot
        position={[20, 5, -0]}
        name="Flyover"
      />

      <HoverSpot
        position={[60, 5, 15]}
        name="Hospital"
      />

      <HoverSpot
        position={[-15, 5, -50]}
        name="DMart"
      />

      <HoverSpot
        position={[65, 5, -50]}
        name="Tower Clock"
      />
      <HoverSpot
  position={[40, 5, -66]}
  name="ISKCON Temple"
/>
<HoverSpot
  position={[0, 5, 0]}
  name="Rudrampeta"
/>

    </>
  )
}