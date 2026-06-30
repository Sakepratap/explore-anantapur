import { useEffect, useState } from 'react'

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = document.querySelectorAll('.landmark')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {

            console.log(
              'Visible:',
              entry.target.dataset.name
            )

            setActiveSection(
              entry.target.dataset.name
            )
          }
        })
      },
      {
        threshold: 0.2,
      }
    )

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return activeSection
}