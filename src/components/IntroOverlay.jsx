export default function IntroOverlay() {

  return (

    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',

        display: 'flex',
        flexDirection:
          'column',

        justifyContent:
          'center',

        alignItems:
          'center',

        background:
          'rgba(0,0,0,0.5)',

        zIndex: 9999,

        pointerEvents:
          'none'
      }}
    >

      <h1
        style={{
          color: '#ffd700',
          fontSize: '4rem'
        }}
      >
        EXPLORE
      </h1>

      <h1
        style={{
          color: 'white',
          fontSize: '4rem'
        }}
      >
        ANANTAPUR
      </h1>

      <p
        style={{
          color: '#ddd',
          marginTop:
            '20px'
        }}
      >
        🏍 Ride Through The City
      </p>

    </div>

  )

}