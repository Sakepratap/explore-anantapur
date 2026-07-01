
import { Canvas } from '@react-three/fiber'
import {
  useRef,
  useState,
  useEffect,
  useContext
} from 'react'
import {
  useFrame,
  useThree
} from '@react-three/fiber'
 import BikeModel from './BikeModel'
 import TowerClockModel
from './TowerClockModel'
  import { Suspense } from 'react'
  import { Text } from '@react-three/drei'
  import { Sky } from '@react-three/drei'
  import {
  TourContext
} from '../context/TourContext'
import DMartModel
from './DMartModel'
import HospitalModel
from './HospitalModel'
import PVKKModel
from './PVKKModel'
import FlyoverModel
from './FlyoverModel'
import CityModels
from './CityModels'
import Hotspots
from './Hotspots'
import HoverLabels
from './HoverLabels'
import WeatherSystem
from './WeatherSystem'
import CameraController
from './CameraController'


const places = [
  { name: 'PVKK', position: [0, 1, 0] },
  { name: 'Rudrampeta', position: [8, 1, 0] },
  { name: 'Ambedkar Flyover', position: [16, 1, 0] },
  { name: 'Govt Hospital', position: [32, 1, 0] },
  { name: 'DMart', position: [40, 1, 0] },
  { name: 'Tower Clock', position: [24, 1, 0] }
]

function Ground() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[60 , -0.1, 0]}
    >
      <planeGeometry args={[200,200]} />
      <meshStandardMaterial
  color="#4caf50"
/>
    </mesh>
  )
}
function LandmarkPin({ position, name }) {
  return (
    <>
      <mesh position={position}>
        <cylinderGeometry args={[0.3,0.3,2]} />
        <meshStandardMaterial color="blue" />
      </mesh>

      <Text
        position={[
          position[0],
          position[1] + 2,
          position[2]
        ]}
        fontSize={0.6}
         color="white"
      >
        {name}
      </Text>
    </>
  )
}

function Road() {
  return (
    <group>

      {/* Main Road */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
      >
        <planeGeometry
          args={[8, 120]}
        />
        <meshStandardMaterial
          color="#2f2f2f"
        />
      </mesh>

      {/* Center Yellow Line */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
      >
        <planeGeometry
          args={[0.25, 120]}
        />
        <meshStandardMaterial
          color="yellow"
        />
      </mesh>

      {/* Left White Line */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-3.5, 0.02, 0]}
      >
        <planeGeometry
          args={[0.15, 120]}
        />
        <meshStandardMaterial
          color="white"
        />
      </mesh>

      {/* Right White Line */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[3.5, 0.02, 0]}
      >
        <planeGeometry
          args={[0.15, 120]}
        />
        <meshStandardMaterial
          color="white"
        />
      </mesh>
      
      {/* hosital to towerclock*/}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[60, 0.01, -25]}
      >
        <planeGeometry
          args={[8, 50]}
        />
        <meshStandardMaterial
          color="#2f2f2f"
        />
      </mesh>
       {/* towerclock t iskcn */}
 <mesh
        rotation={[-Math.PI / 2, 0, 300]}s
        position={[30, 0.01, -50]}
      >
        <planeGeometry
          args={[8, 60]}
        />
        <meshStandardMaterial
          color="#2f2f2f"
        />
      </mesh>

 {/* Rudrameta t hsital */}
       <mesh
        rotation={[-Math.PI / 2, 0, 300]}s
        position={[30, 0.01, 0]}
      >
        <planeGeometry
          args={[8, 60]}
        />
        <meshStandardMaterial
          color="#2f2f2f"
        />
      </mesh>
       {/* vkk t rudrameta */}
      <mesh
        rotation={[-Math.PI / 2, 0, 300]}s
        position={[-20, 0.01, 0]}
      >
        <planeGeometry
          args={[8, 60]}
        />
        <meshStandardMaterial
          color="#2f2f2f"
        />
      </mesh>


    </group>
    
  )
}
  

function Tree({ position }) {
  return (
    <group position={position}>

      {/* Tree Trunk */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 2]} />
        <meshStandardMaterial color="brown" />
      </mesh>

      {/* Tree Leaves */}
      <mesh position={[0, 3, 0]}>
        <coneGeometry args={[1, 2, 8]} />
        <meshStandardMaterial color="green" />
      </mesh>

    </group>
  )
}

function TowerClock({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[2, 8, 2]} />
        <meshStandardMaterial color="gold" />
      </mesh>

      <mesh position={[0, 8.5, 0]}>
        <sphereGeometry args={[1]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <Text
  position={[0, 11, 0]}
  fontSize={0.8}
  color="white"
>
  Tower Clock
</Text>

    </group>
  )
}
function PVKKBuilding({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[5, 4, 4]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0, 4.5, 0]}>
        <coneGeometry args={[3, 2, 4]} />
        <meshStandardMaterial color="red" />
      </mesh>
      <Text
  position={[0, 7, 0]}
  fontSize={0.8}
  color="white"
>
  PVKK
</Text>

    </group>
  )
}
function Flyover({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[10, 1, 4]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <mesh position={[-4, 1, 0]}>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="darkgray" />
      </mesh>

      <mesh position={[4, 1, 0]}>
        <boxGeometry args={[0.5, 2, 0.5]} />
        <meshStandardMaterial color="darkgray" />
      </mesh>
      <Text
  position={[0, 8, 0]}
  fontSize={0.8}
  color="white"
>
  Ambedkar Flyover
</Text>

    </group>
  )
}
function Hospital({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[6, 6, 4]} />
        <meshStandardMaterial color="lightblue" />
      </mesh>

      <mesh position={[0, 5, 2.1]}>
        <boxGeometry args={[2, 0.5, 0.2]} />
        <meshStandardMaterial color="red" />
      </mesh>
      <Text
  position={[0, 8, 0]}
  
  fontSize={0.8}
  color="white"
>
  Hospital
</Text>

    </group>
  )
}
function DMart({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[8, 4, 5]} />
        <meshStandardMaterial color="green" />
      </mesh>

      <Text
        position={[0, 5, 0]}
        fontSize={0.8}
        color="white"
      >
        DMart
      </Text>

    </group>
  )
}
function Building({
  position,
  width = 4,
  height = 6,
  depth = 4,
  color = '#cccccc',
  name
}) {
  return (
    <group position={position}>

      <mesh position={[0, height / 2, 0]}>
        <boxGeometry
          args={[width, height, depth]}
        />
        <meshStandardMaterial
          color={color}
        />
      </mesh>

      <Text
        position={[0, height + 1, 0]}
        fontSize={0.8}
        color="white"
      >
        {name}
      </Text>

    </group>
  )
}
function Car({ startX, z }) {

  const carRef = useRef()

  useFrame(() => {

    if (!carRef.current) return

    carRef.current.position.x += 0.05

    if (
      carRef.current.position.x > 60
    ) {
      carRef.current.position.x = -20
    }

  })

  return (
    <mesh
      ref={carRef}
      position={[startX, 0.5, z]}
    >
      <boxGeometry args={[2,1,1]} />
      <meshStandardMaterial
        color="red"
      />
    </mesh>
  )
}
function StreetLight({ position,isNight }) {
 
  return (
    <group position={position}>

      <mesh position={[0,3,0]}>
        <cylinderGeometry
          args={[0.1,0.1,6]}
        />
        <meshStandardMaterial
          color="gray"
        />
      </mesh>

      <pointLight
  position={[0,8,0]}
  intensity={
    isNight ? 4 : 0
  }
  distance={20}
  color="#ffd700"
/>
      <mesh position={[0,6,0]}>
        <sphereGeometry
          args={[0.3]}
        />
       <meshStandardMaterial wireframe />
      </mesh>

    </group>
  )
}
function TrafficSignal({ position }) {

  const [light, setLight] =
    useState('red')

  useEffect(() => {

    const interval =
      setInterval(() => {

        setLight(prev => {

          if (prev === 'red')
            return 'green'

          if (prev === 'green')
            return 'yellow'

          return 'red'

        })

      }, 3000)

    return () =>
      clearInterval(interval)

  }, [])

  return (
    <group position={position}>

      <mesh position={[0,3,0]}>
        <cylinderGeometry
          args={[0.1,0.1,6]}
        />
        <meshStandardMaterial
          color="gray"
        />
      </mesh>

      <mesh position={[0,5,0]}>
        <boxGeometry
          args={[1,2.5,1]}
        />
        <meshStandardMaterial
          color="black"
        />
      </mesh>

      <mesh position={[0,5.8,0.6]}>
        <sphereGeometry args={[0.2]} />
        <meshStandardMaterial
          color={
            light === 'red'
              ? 'red'
              : '#330000'
          }
        />
      </mesh>

      <mesh position={[0,5,0.6]}>
        <sphereGeometry args={[0.2]} />
        <meshStandardMaterial
          color={
            light === 'yellow'
              ? 'yellow'
              : '#333300'
          }
        />
      </mesh>

      <mesh position={[0,4.2,0.6]}>
        <sphereGeometry args={[0.2]} />
        <meshStandardMaterial
          color={
            light === 'green'
              ? 'lime'
              : '#003300'
          }
        />
      </mesh>

    </group>
  )
}
function Person({ position }) {

  const personRef = useRef()

  useFrame(() => {

    if (!personRef.current) return

    personRef.current.position.x += 0.02

    if (personRef.current.position.x > 50) {
      personRef.current.position.x = 0
    }

  })

  return (
    <group
      ref={personRef}
      position={position}
    >

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[1,3,1]} />
        <meshStandardMaterial color="red" />
      </mesh>

      <mesh position={[0,4.2,0]}>
        <sphereGeometry args={[0.8]} />
        <meshStandardMaterial color="yellow" />
      </mesh>

      <Text
        position={[0,6,0]}
        fontSize={0.8}
        color="white"
      >
        Walker
      </Text>

    </group>
  )
}
const TOUR_POINTS = [
  { x: 0, name: 'PVKK' },
  { x: 16, name: 'Flyover' },
  { x: 24, name: 'Tower Clock' },
  { x: 32, name: 'Hospital' },
  { x: 40, name: 'DMart' }
]
export default function ThreeScene({
  isNight
}) {
  const {
  setFocusedLandmark
} = useContext(
  TourContext
)
  const [droneMode,
    setDroneMode] =
    useState(false)
    const [autoTour, setAutoTour] =
  useState(false)

const tourIndexRef =
  useRef(0)
useEffect(() => {

  if (!autoTour) return

  const interval =
    setInterval(() => {

      tourIndexRef.current++

      if (
        tourIndexRef.current >=
        TOUR_POINTS.length
      ) {
        tourIndexRef.current = 0
      }

    }, 4000)

  return () =>
    clearInterval(interval)

}, [autoTour])
  return (
    <><button
  style={{
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 999999,
    padding: '10px 20px'
  }}
  onClick={() =>
    setDroneMode(
      !droneMode
    )
  }
>
  {
    droneMode
  ? '🚁 Drone ON'
  : '🚁 Drone OFF'
  }
</button>
<button
  style={{
    position: 'absolute',
    top: 70,
    left: 20,
    zIndex: 999999,
    padding: '10px 20px'
  }}
  onClick={() =>
    setAutoTour(!autoTour)
  }
>
  {
    autoTour
      ? '⏹ Stop Tour'
      : '🎥 Auto Tour'
  }
</button>
   <Canvas
  camera={{
      position: [0, 150, 150],
    fov: 60
  }}
><WeatherSystem
  isNight={isNight}
/>
     <ambientLight
  intensity={0.05}
/>

      <CameraController
  droneMode={droneMode}
  autoTour={autoTour}
  tourIndexRef={tourIndexRef}
  TOUR_POINTS={TOUR_POINTS}
/>

<directionalLight
  position={[30,20,5]}
  intensity={
  isNight
    ? 0.3
    : 2
}
/>

<directionalLight
  position={[-20,10,-20]}
  intensity={1}
  color="#ff6b35"
/>
{/* <axesHelper args={[20]} /> */}
{/* <gridHelper args={[200, 50]} /> */}

<Ground />
      <Ground />
      
      <Road /><Person position={[0,0,12]} />
      <mesh position={[5, 3, 5]}>
  <boxGeometry args={[2,2,2]} />
  <meshStandardMaterial color="hotpink" />
</mesh>
<Car
  startX={-60}
  z={2}
/>
{/*
<Car
  startX={-20}
  z={-2}
/>

<Car
  startX={20}
  z={2}
/>
<Car startX={-10} z={2} />
<Car startX={10} z={-2} />
<Car startX={30} z={2} />*/}
<StreetLight
  position={[5,0,8]}
  isNight={isNight}
/>

<StreetLight
  position={[15,0,-8]}
  isNight={isNight}
/>

<StreetLight
  position={[25,0,8]}
  isNight={isNight}
/>

<StreetLight
  position={[35,0,-8]}
  isNight={isNight}
/>
<TrafficSignal
  position={[20, 0, 8]}
/>
<TrafficSignal
  position={[35, 0, -8]}
/>
<CityModels />
<Hotspots />
<HoverLabels />

      <Suspense fallback={null}>
    <BikeModel />
    
  </Suspense>
      {
  Array.from({ length: 60 }).map((_, i) => (
    <Tree
      key={i}
      position={[
        i * 3,
        0,
        i % 2 === 0 ? 10 : -10
      ]}
    />
  ))
}
    {/* <OrbitControls /> */}

    </Canvas>
    </>
  )
}