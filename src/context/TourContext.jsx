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

  return (
    <TourContext.Provider
      value={{
  currentLandmark,
  setCurrentLandmark,
 focusedLandmark,
  setFocusedLandmark,
  showJourneyComplete,
  setShowJourneyComplete
}}
    >
      {children}
    </TourContext.Provider>
  )
}