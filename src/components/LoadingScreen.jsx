import { useEffect, useState } from 'react'

export default function LoadingScreen({
  onFinish
}) {

  const [progress,
  setProgress] =
  useState(0)

const [fadeOut,
  setFadeOut] =
  useState(false)
  useEffect(() => {

    const interval =
      setInterval(() => {

        setProgress(prev => {

          if (prev >= 100) {

            clearInterval(
              interval
            )

            setFadeOut(true)

setTimeout(() => {

  onFinish()

}, 1000)
            return 100
          }

          return prev + 1

        })

      }, 30)

    return () =>
      clearInterval(
        interval
      )

  }, [onFinish])

  return (

    <div
      style={{
        opacity:
  fadeOut
    ? 0
    : 1,

transition:
  'opacity 1s ease',
        position: 'fixed',
        inset: 0,
        background:
          '#050816',
        display: 'flex',
        flexDirection:
          'column',
        justifyContent:
          'center',
        alignItems:
          'center',
        zIndex: 999999
        
      }}
    >

      <h1
        style={{
          color: 'white',
          fontSize: '3rem',
          letterSpacing:
            '8px'
        }}
      >
        EXPLORE
      </h1>

      <h1
        style={{
          color: '#ffd700',
          fontSize: '3rem'
        }}
      >
        ANANTAPUR
      </h1>

      <p
        style={{
          color: '#aaa'
        }}
      >
        Loading City...
      </p>

      <div
        style={{
          width: '300px',
          height: '12px',
          background:
            '#222',
          marginTop:
            '20px',
          borderRadius:
            '20px'
        }}
      >

        <div
          style={{
            width:
              `${progress}%`,
            height: '100%',
            background:
              '#ffd700',
            borderRadius:
              '20px',
            transition:
              '0.2s'
          }}
        />

      </div>

      <p
        style={{
          color: 'white',
          marginTop:
            '15px'
        }}
      >
        {progress}%
      </p>

    </div>

  )
}