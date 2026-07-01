import LoadingScreen
from './components/LoadingScreen'
import IntroOverlay
from './components/IntroOverlay'
import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'

import './App.css'

import Bike from './components/Bike'
import Road from './components/Road'
import Landmark from './components/Landmark'
import Clouds from './components/Clouds'
import Trees from './components/Trees'
import RouteMap from './components/RouteMap'
import CurrentLocation from './components/CurrentLocation'
import LandmarkInfo from './components/LandmarkInfo'
import AchievementPopup from './components/AchievementPopup'
import ArrivalPopup from './components/ArrivalPopup'
import LandmarkPopup
from './components/LandmarkPopup'
import GPSMiniMap
from './components/GPSMiniMap'
import JourneyComplete from './components/JourneyComplete'
import ThreeScene from './components/ThreeScene'
import { landmarks } from './data/landmarks'
import { TourProvider,TourContext } from './context/TourContext'
import { useContext } from 'react'
import useActiveSection
from './hooks/useActiveSection'
import SoundController
from './components/SoundController'


function AppContent() {
  const {
  showJourneyComplete,
  setShowJourneyComplete
} = useContext(TourContext)
const activeSection =
  useActiveSection()
  const [isNight, setIsNight] =
    useState(false)
    const [
  soundEnabled,
  setSoundEnabled
] = useState(false)
    const [show3D, setShow3D] =
  useState(false)
  const [
  showLoading,
  setShowLoading
] = useState(true)
const [
  showIntro,
  setShowIntro
] = useState(false)
const [
  rainEnabled,
  setRainEnabled
] = useState(false)
const [
  lightningFlash,
  setLightningFlash
] = useState(false)
  useEffect(() => {

    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    const handleScroll = () => {

      const scrollPosition =
        window.scrollY

      gsap.to('.bike', {
        x: Math.min(
          scrollPosition * 0.05,
          500
        ),
        duration: 0.3
      })

      const docHeight =
        document.documentElement
          .scrollHeight -
        window.innerHeight

      const progress =
        (scrollPosition /
          docHeight) * 100

      gsap.to(
        '.progress-bar',
        {
          width: `${progress}%`,
          duration: 0.2
        }
      )

    }
    window.addEventListener(
      'scroll',
      handleScroll
    )

    return () => {

      window.removeEventListener(
        'scroll',
        handleScroll
      )

      lenis.destroy()

    }

  }, [])
  useEffect(() => {

  if (
    activeSection ===
    'DMart'
  ) {

    setShowJourneyComplete(
      true
    )

  }

}, [
  activeSection,
  setShowJourneyComplete
])
if (showLoading) {

  return (
    <LoadingScreen
      onFinish={() => {

  setShowLoading(false)

  setShowIntro(true)

  setTimeout(() => {

    setShowIntro(false)

  }, 3000)

}}
    />
  )

}
  return (

    <div
      className={
        
        isNight
          ? 'app night-mode'
          : 'app'
      }
      
      
    >{
  showIntro && (
    <IntroOverlay />
  )
}

     <div className="progress-bar"></div>

{!show3D && (
  <>
    <Clouds />
    <Trees />

    <CurrentLocation />
    <LandmarkInfo />
    <AchievementPopup />
    <ArrivalPopup />
   
    <RouteMap />

    <Bike />
    <Road />

  </>
  
)}

<LandmarkPopup />
<JourneyComplete
  show={showJourneyComplete}
  onRestart={() => {

    setShowJourneyComplete(
      false
    )

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

  }}
/>
<SoundController
  soundEnabled={
    soundEnabled
  }
  isNight={isNight}
  rainEnabled={
    rainEnabled
  }
/>
<section
  style={{
    height: '100vh'
  }}
></section>
<GPSMiniMap />
      {/* HERO */}

      <section className="hero">

        <h1>
          🏍️ Explore Anantapur
        </h1>

        <p>
          Experience Anantapur
          Like Never Before
        </p>

        <p>
          Travel through roads,
          landmarks and stories
          of Anantapur.
        </p>
        <button
  onClick={() =>
    setRainEnabled(
      !rainEnabled
    )
  }
>
  {rainEnabled
    ? '🌧 Rain Off'
    : '🌧 Rain On'}
</button>

        <button
          onClick={() => {

            const firstLandmark =
              document.querySelector(
                '.landmark'
              )

            firstLandmark
              ?.scrollIntoView({
                behavior: 'smooth'
              })

          }}
        >
          Start Journey
        </button>

        <button
          className="theme-toggle"
          onClick={() =>
            setIsNight(
              !isNight
            )
          }
        >
          {
            isNight
              ? '☀️ Day'
              : '🌙 Night'
          }
        </button>
        <button
  onClick={() =>
    setSoundEnabled(
      !soundEnabled
    )
  }
>
  {
    soundEnabled
      ? '🔇 Sound Off'
      : '🔊 Sound On'
  }
</button>

        <div
          className="
            scroll-indicator
          "
        >
          ↓ Scroll To Explore ↓
        </div>

      </section>

      {/* 3D CITY TOUR */}
<button
  onClick={() =>
    setShow3D(!show3D)
  }
>
  {show3D
    ? 'Exit 3D City'
    : 'Enter 3D City'}
</button>
      <section
        style={{
          height: '100vh'
        }}
      >
        <ThreeScene
  isNight={isNight}
/>
      </section>

      {/* LANDMARKS */}

      {
        landmarks.map(
          (
            place,
            index
          ) => (

            <Landmark
              key={index}
              name={
                place.name
              }
              description={
                place.description
              }
              image={
                place.image
              }
              facts={
                place.facts
              }
            />

          )
        )
      }

    </div>

  )
}

export default function App() {

  return (

    <TourProvider>

      <AppContent />

    </TourProvider>

  )
}