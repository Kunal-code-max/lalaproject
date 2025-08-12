"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Hero() {
  // Use public folder images (move your images to public/images/)
  const images = [
    { src: "/assets/front-scroll2.jpg", alt: "Cricket Equipment Collection" },
    { src: "/assets/front-scroll3.jpg", alt: "Professional Cricket Gear" },
    { src: "/assets/front-scroll.jpg", alt: "Premium Cricket Bats" },
    { src: "/assets/front-scroll4.jpg", alt: "Tournament Ready Equipment" },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [imageErrors, setImageErrors] = useState<boolean[]>(new Array(images.length).fill(false))

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const handleImageError = (index: number) => {
    setImageErrors((prev) => {
      const newErrors = [...prev]
      newErrors[index] = true
      return newErrors
    })
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000) // auto-slide every 5 sec
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Sliding Images */}
      <div
        className="absolute inset-0 flex transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((image, i) => (
          <div key={i} className="relative w-full h-full" style={{ flex: "0 0 100%" }}>
            {imageErrors[i] ? (
              <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">🏏</div>
                  <div>Cricket Equipment</div>
                </div>
              </div>
            ) : (
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                onError={() => handleImageError(i)}
                loading={i === 0 ? "eager" : "lazy"}
              />
            )}
            {/* Individual image overlay for better text readability */}
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
      </div>

      {/* Left Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors duration-300 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Right Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors duration-300 z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />

      {/* Text content */}
      <div className="relative container mx-auto h-full flex items-end pb-16 z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-in">
            Crafting Excellence in Cricket Gear
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6 animate-fade-in-delay">
            Designed in Meerut. Trusted across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Explore Collection
            </button>
            <button className="border-2 border-white/50 hover:border-white text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 hover:bg-white/10">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
