import { useEffect, useRef } from 'react'

export default function SoundController({
  soundEnabled,
  isNight,
  rainEnabled
}) {

  const windRef =
    useRef(null)
    const rainRef =
  useRef(null)
  const thunderRef =
  useRef(null)

  useEffect(() => {

    windRef.current =
      new Audio(
        '/sounds/wind.mp3'
      )
      rainRef.current =
  new Audio(
    '/sounds/rain.mp3'
  )
  thunderRef.current =
  new Audio(
    '/sounds/thunder.mp3'
  )

thunderRef.current.volume =
  1

rainRef.current.loop =
  true

rainRef.current.volume =
  0.5

    windRef.current.loop =
      true

    return () => {

      windRef.current?.pause()

    }

  }, [])
  

  useEffect(() => {

    if (!windRef.current)
      return

    windRef.current.volume =
      isNight
        ? 0.9
        : 0.2

    if (soundEnabled) {
        if (
  rainEnabled
) {

  rainRef.current
    ?.play()
    .catch(
      console.error
    )

} else {

  rainRef.current
    ?.pause()

}

      windRef.current.play()
        .catch(console.error)

    } else {

      windRef.current.pause()

    }

  }, [
    soundEnabled,
    isNight
  ])

  return null
}
