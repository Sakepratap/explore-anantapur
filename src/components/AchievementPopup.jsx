import useActiveSection from '../hooks/useActiveSection'

function AchievementPopup() {

  const activeSection = useActiveSection()

  if (!activeSection) return null

  return (
    <div className="achievement-popup">
      🏆 Landmark Discovered

      <h3>{activeSection}</h3>
    </div>
  )
}

export default AchievementPopup