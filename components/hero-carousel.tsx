"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const heroSlides = [
  {
    id: 1,
    image: "https://i.imgur.com/gHwpuXs.jpeg",
    title: "AVATR 11",
    subtitle: "Intelligent Luxury, Redefined",
  },
  {
    id: 2,
    image: "https://i.imgur.com/abEYiQL.jpeg",
    title: "AVATR 12",
    subtitle: "Tech Aesthetics, Ultimate Experience",
  },
  {
    id: 3,
    image: "https://i.imgur.com/4cWMrJm.jpeg",
    title: "AVATR 07",
    subtitle: "Dynamic Pioneer, Future Forward",
  },
  {
    id: 4,
    image: "https://i.imgur.com/q1rrApf.jpeg",
    title: "AVATR 06",
    subtitle: "Elegant Agility, Urban Style",
  },
  {
    id: 5,
    image: "https://i.imgur.com/1fiNOLs.jpeg",
    title: "AVATR 06T",
    subtitle: "Boundless Exploration, Freedom of Choice",
  },
  {
    id: 6,
    image: "https://i.imgur.com/udLHxVX.jpeg",
    title: "AVATR 011",
    subtitle: "Flagship Excellence, Premium Choice",
  },
  {
    id: 7,
    image: "https://i.imgur.com/XHlrfnd.jpeg",
    title: "AVATR 012",
    subtitle: "Ultimate Luxury, Pinnacle Design",
  },
]

export function HeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const scrollToIndex = useCallback((index: number) => {
    if (!containerRef.current) return
    const container = containerRef.current
    const cardWidth = container.offsetWidth * 0.86 + 16
    const scrollPosition = index * cardWidth
    container.scrollTo({ left: scrollPosition, behavior: "smooth" })
    setCurrentIndex(index)
  }, [])

  const handleScroll = useCallback(() => {
    if (!containerRef.current || isDragging) return
    const container = containerRef.current
    const cardWidth = container.offsetWidth * 0.86 + 16
    const newIndex = Math.round(container.scrollLeft / cardWidth)
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < heroSlides.length) {
      setCurrentIndex(newIndex)
    }
  }, [currentIndex, isDragging])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  const handlePrev = () => {
    const newIndex = Math.max(0, currentIndex - 1)
    scrollToIndex(newIndex)
  }

  const handleNext = () => {
    const newIndex = Math.min(heroSlides.length - 1, currentIndex + 1)
    scrollToIndex(newIndex)
  }

  return (
    <section className="relative pt-24 pb-8 sm:pb-12 bg-white">
      {/* Carousel Container */}
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {heroSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className="relative flex-shrink-0 w-[86%] snap-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 86vw, 86vw"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 text-white"
              >
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  {slide.title}
                </h2>
                <p className="mt-1 text-sm sm:text-base text-white/80 font-light">
                  {slide.subtitle}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between px-5 mt-5">
        {/* Dots */}
        <div className="flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                currentIndex === index
                  ? "w-6 bg-black"
                  : "w-1.5 bg-black/20 hover:bg-black/40"
              )}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex gap-2">
          <motion.button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={cn(
              "flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 transition-all bg-white",
              currentIndex === 0
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-gray-50"
            )}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            onClick={handleNext}
            disabled={currentIndex === heroSlides.length - 1}
            className={cn(
              "flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 transition-all bg-white",
              currentIndex === heroSlides.length - 1
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-gray-50"
            )}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
