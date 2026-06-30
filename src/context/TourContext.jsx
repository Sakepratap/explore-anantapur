import { createContext, useState } from 'react'

export const TourContext =
  createContext()

export function TourProvider({
  children
}) {

  const [currentLandmark,
    setCurrentLandmark] =
    useState('')
    const [focusedLandmark,
  setFocusedLandmark] =
  useState(null)
    const [
  showJourneyComplete,
  setShowJourneyComplete
] = useState(false)
const [
  visitedLandmarks,
  setVisitedLandmarks
] = useState([])
  return (
    <TourContext.Provider
      value={{
  currentLandmark,
  setCurrentLandmark,

  focusedLandmark,
  setFocusedLandmark,

  showJourneyComplete,
  setShowJourneyComplete,

  visitedLandmarks,
  setVisitedLandmarks
}}
    >
      {children}
    </TourContext.Provider>
  )
}