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
        position={[-30, 5, 15]}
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
<mesh
  position={[8,15,0]}
  onClick={() =>
    setFocusedLandmark(
      'Rudrampeta'
    )
  }
>
  <boxGeometry
    args={[0, 5, 0]}
  />
  <meshBasicMaterial
    transparent
    opacity={0}
  />
</mesh>
      {/* Flyover */}
      <mesh
        position={[20, 5, -0]}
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
        position={[60, 5, 15]}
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
        position={[-15, 5, -50]}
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
        position={[65, 5, -50]}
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
<mesh
  position={[40, 5, -66]}
  onClick={() =>
    setFocusedLandmark(
      'ISKCON Temple'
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
<mesh
  position={[8,15,0]}
  onClick={() =>
    setFocusedLandmark(
      'Rudrampeta'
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
    </>
  )
}