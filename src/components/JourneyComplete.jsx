export default function JourneyComplete({
  show,
  onRestart
}) {

  if (!show) return null

  return (
    <div className="journey-popup">

      <h1>🎉 Journey Completed</h1>

      <p>
        You explored Anantapur City
      </p>

      <button onClick={onRestart}>
        Start Again
      </button>

    </div>
  )
}