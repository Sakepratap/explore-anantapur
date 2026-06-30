function MiniMap({ currentLandmark }) {
  return (
    <div className="mini-map">
      <h3>🗺️ Route</h3>

      <div>🏫 PVKK</div>
      <div>🌉 Flyover</div>
      <div>🕰️ Tower Clock</div>
      <div>🏥 Hospital</div>
      <div>🏬 DMart</div>

      <hr />

      <strong>
        📍 {currentLandmark}
      </strong>
    </div>
  )
}

export default MiniMap