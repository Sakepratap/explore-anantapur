import {
  useEffect,
  useState,
  useRef
} from 'react'

export default function Lightning() {

  const [flash,
    setFlash] =
    useState(false)
    const thunderRef =
  useRef(null)

  useEffect(() => {
thunderRef.current =
  new Audio(
    '/sounds/thunder.mp3'
  )

thunderRef.current.volume =
  1
    const interval =
      setInterval(() => {

  
        setFlash(true)
        setTimeout(() => {

  thunderRef.current
    ?.play()
    .catch(
      console.error
    )

}, 400)

        setTimeout(() => {

          setFlash(false)

        }, 500)

      }, 2000)

    return () =>
      clearInterval(
        interval
      )

  }, [])

  if (!flash)
    return null
  

  return (
  <>
    <ambientLight
      intensity={3}
      color="white"
    />

    <pointLight
      position={[20,60,0]}
      intensity={150}
      color="white"
    />
  </>
)
}