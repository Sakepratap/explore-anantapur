import useActiveSection from '../hooks/useActiveSection'

function CurrentLocation() {

  const activeSection =
    useActiveSection()

  return (
    <div className="current-location">
      📍 {activeSection || 'Starting Journey'}
    </div>
  )
}

export default CurrentLocation