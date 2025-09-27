'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ImageZoom({ src, alt }) {
  const [zoomed, setZoomed] = useState(false)

  return (
    <>
      <Image
        src={src}
        alt={alt}
        width={500}
        height={600}
        className="w-full h-96 object-cover cursor-zoom-in"
        onClick={() => setZoomed(true)}
      />

      {zoomed && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={() => setZoomed(false)}>
          <Image
            src={src}
            alt={alt}
            width={800}
            height={1000}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </>
  )
}
