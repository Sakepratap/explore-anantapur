import { useState } from 'react'

function Gallery({ images }) {

  const [current, setCurrent] =
    useState(0)

  if (!images?.length) return null

  return (
    <div className="gallery">

      <img
        src={images[current]}
        alt=""
        className="gallery-image"
      />

      <div className="gallery-buttons">

        <button
          onClick={() =>
            setCurrent(
              (current - 1 + images.length)
              % images.length
            )
          }
        >
          ◀
        </button>

        <button
          onClick={() =>
            setCurrent(
              (current + 1)
              % images.length
            )
          }
        >
          ▶
        </button>

      </div>

    </div>
  )
}

export default Gallery