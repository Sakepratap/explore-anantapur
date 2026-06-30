import { useEffect, useState } from 'react'

export default function Lightning() {

  const [flash,
    setFlash] =
    useState(false)

  useEffect(() => {

    const interval =
      setInterval(() => {

        setFlash(true)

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