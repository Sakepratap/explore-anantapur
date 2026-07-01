import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

export default function Car({
  startX,
  z
}) {

  const { scene } =
    useGLTF('/models/Car.glb')

  const carRef = useRef()

  useFrame(() => {

    if (!carRef.current)
      return

    carRef.current.position.x += 0.05

    if (
      carRef.current.position.x > 80
    ) {

      carRef.current.position.x = -80

    }

  })

  return (

    <primitive
      ref={carRef}
      object={scene}
      position={[
        startX,
        0,
        z
      ]}
      scale={10}
      rotation={[
        0,
        0,
        0
      ]}
    />

  )
}