import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Rain() {

  const rainRef = useRef([])

  useFrame(() => {

    rainRef.current.forEach((drop) => {

      if (!drop) return

      drop.position.y -= 0.8

      if (drop.position.y < 0) {
        drop.position.y = 100
      }

    })

  })

  return (
    <group>

      {
        Array.from({ length: 1000 }).map((_, i) => (

          <mesh
            key={i}
            ref={(el) =>
              rainRef.current[i] = el
            }
            position={[
              Math.random() * 200 - 100,
              Math.random() * 100,
              Math.random() * 200 - 100
            ]}
          >

            <boxGeometry
              args={[
                0.05,
                0.8,
                0.05
              ]}
            />

            <meshBasicMaterial
              color="skyblue"
            />

          </mesh>

        ))
      }

    </group>
  )
}