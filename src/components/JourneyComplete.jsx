export default function JourneyComplete({
  show,
  onRestart
}) {

  if (!show) return null

  return (

    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform:
          'translate(-50%, -50%)',

        background:
          'rgba(15,15,20,0.9)',

        backdropFilter:
          'blur(12px)',

        padding: '30px',

        borderRadius: '20px',

        border:
          '1px solid rgba(255,215,0,0.3)',

        boxShadow:
          '0 0 30px rgba(255,215,0,0.25)',

        width: '450px',

        textAlign: 'center',

        zIndex: 999999
      }}
    >

      <h1
        style={{
          color: '#ffd700'
        }}
      >
        🎉 Journey Completed
      </h1>

      <p
        style={{
          color: 'white'
        }}
      >
        You successfully explored
        Anantapur City.
      </p>

      <hr />

      <h3
        style={{
          color: '#ffd700'
        }}
      >
        🏆 Visited Landmarks
      </h3>

      <p style={{color:'white'}}>
        ✅ PVKK
      </p>

      <p style={{color:'white'}}>
        ✅ Tower Clock
      </p>

      <p style={{color:'white'}}>
        ✅ Ambedkar Flyover
      </p>

      <p style={{color:'white'}}>
        ✅ Hospital
      </p>

      <p style={{color:'white'}}>
        ✅ DMart
      </p>

      <hr />

      <h2
        style={{
          color:'#ffd700'
        }}
      >
        Explorer Score: 100%
      </h2>

      <button
        onClick={onRestart}
        style={{
          width:'100%',
          padding:'12px',
          marginTop:'15px',

          border:'none',

          borderRadius:'10px',

          background:'#ffd700',

          fontWeight:'bold',

          cursor:'pointer'
        }}
      >
        🔄 Explore Again
      </button>

    </div>

  )
}