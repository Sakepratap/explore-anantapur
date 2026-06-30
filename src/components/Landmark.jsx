import { useEffect, useRef } from 'react'
import gsap from 'gsap'


function Landmark({ name, description, image, facts }) {

  const cardRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {

    // Card Animation
    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
      }
    )

    // Parallax Effect
    const section = sectionRef.current

    const handleScroll = () => {

      if (!section) return

      const rect =
        section.getBoundingClientRect()

      const offset =
        rect.top * 0.3

      gsap.to(section, {
        backgroundPosition:
          `center ${offset}px`,
        duration: 0.3,
        ease: 'power1.out'
      })

    }

    window.addEventListener(
      'scroll',
      handleScroll
    )

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      )
    }

  }, [])

  return (
    <section
      ref={sectionRef}
      className="landmark"
      data-name={name}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div
        ref={cardRef}
        className="landmark-card"
      >
        <h1>📍 {name}</h1>

        <p>{description}</p>

        {facts && (
          <ul>
            {facts.map((fact, index) => (
              <li key={index}>
                {fact}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default Landmark