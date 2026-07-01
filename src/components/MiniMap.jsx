function MiniMap({ currentLandmark }) {
  return (
    <div className="mini-map">
      <h3>🗺️ Route</h3>

   <div>🏫 PVKK</div>
<div>📍 Rudrampeta</div>
<div>🌉 Ambedkar Flyover</div>
<div>🏥 Govt Hospital</div>
<div>🕰️ Tower Clock</div>
<div>🛕 ISKCON</div>
<div>🏬 DMart</div>
      <hr />

      <strong>
        📍 {currentLandmark}
      </strong>
    </div>
  )
}

export default MiniMap