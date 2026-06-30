import { useContext } from 'react'
import {
  TourContext
} from '../context/TourContext'

export default function Hotspots() {

  const {
    setFocusedLandmark
  } = useContext(
    TourContext
  )

  return (
    <>

      {/* PVKK */}
      <mesh
        position={[-2, 15, 19]}
        onClick={() =>
          setFocusedLandmark(
            'PVKK'
          )
        }
      >
        <boxGeometry
          args={[12,20,12]}
        />
        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

      {/* Flyover */}
      <mesh
        position={[16,15,0]}
        onClick={() =>
          setFocusedLandmark(
            'Ambedkar Flyover'
          )
        }
      >
        <boxGeometry
          args={[20,20,12]}
        />
        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

      {/* Hospital */}
      <mesh
        position={[50,15,25]}
        onClick={() =>
          setFocusedLandmark(
            'Hospital'
          )
        }
      >
        <boxGeometry
          args={[12,20,12]}
        />
        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

      {/* DMart */}
      <mesh
        position={[50,15,-18]}
        onClick={() =>
          setFocusedLandmark(
            'DMart'
          )
        }
      >
        <boxGeometry
          args={[12,20,12]}
        />
        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

      {/* Tower Clock */}
      <mesh
        position={[24,15,-8]}
        onClick={() =>
          setFocusedLandmark(
            'Tower Clock'
          )
        }
      >
        <boxGeometry
          args={[4,10,4]}
        />
        <meshBasicMaterial
          transparent
          opacity={0}
        />
      </mesh>

    </>
  )
}