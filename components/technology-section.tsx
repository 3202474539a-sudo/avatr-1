"use client"

import { useRef, useCallback, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface TechFeature {
  id: number
  image: string
  title: string
  description: string
}

const techFeatures: TechFeature[] = [
  {
    id: 1,
    image: "https://i.imgur.com/rN8KVlW.jpeg",
    title: "Next-Gen Smart EV Architecture",
    description: "Built on advanced intelligent cockpit and high-performance electric drive systems",
  },
  {
    id: 2,
    image: "https://i.imgur.com/kzV3gA6.jpeg",
    title: "Flexible Multi-Vehicle Development & Full Compatibility",
    description: "Covering sedans, SUVs, crossovers and more to meet diverse mobility needs",
  },
  {
    id: 3,
    image: "https://i.imgur.com/TtzzbF6.jpeg",
    title: "Cutting-Edge Integrated Tech & Secure Interaction",
    description: "Fusion of multi-sensor perception and AI decision systems for safe autonomous driving",
  },
]

interface TechnologySectionProps {
  onLearnMore: () => void
}

export function TechnologySection({ onLearnMore }: TechnologySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const scrollToIndex = useCallback((index: number) => {
    if (!containerRef.current) return
    const container = containerRef.current
    const cardWidth = container.offsetWidth * 0.86 + 16
    container.scrollTo({ left: index * cardWidth, behavior: "smooth" })
    setCurrentIndex(index)
  }, [])

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return
    const container = containerRef.current
    const cardWidth = container.offsetWidth * 0.86 + 16
    const newIndex = Math.round(container.scrollLeft / cardWidth)
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < techFeatures.length) {
      setCurrentIndex(newIndex)
    }
  }, [currentIndex])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  return (
    <section
      ref={sectionRef}
      id="technology"
      className="py-16 sm:py-20 bg-white rounded-t-3xl"
    >
      {/* Tech Carousel */}
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 hide-scrollbar"
      >
        {techFeatures.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.15, duration: 0.8 }}
            className="flex-shrink-0 w-[86%] snap-center"
          >
            {/* Image with max-height 260px */}
            <div className="relative w-full h-[260px] overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 86vw, 86vw"
              />
            </div>

            {/* Content with fade-up animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mt-5"
            >
              <p className="text-base sm:text-lg font-normal text-gray-900">
                {feature.title}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                {feature.description}
              </p>
              <motion.button
                onClick={onLearnMore}
                className="mt-4 w-full py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-900 transition-colors"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between px-5 mt-6">
        <div className="flex gap-2">
          {techFeatures.map((_, index) => (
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

        <div className="flex gap-2">
          <motion.button
            onClick={() => scrollToIndex(Math.max(0, currentIndex - 1))}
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
            onClick={() => scrollToIndex(Math.min(techFeatures.length - 1, currentIndex + 1))}
            disabled={currentIndex === techFeatures.length - 1}
            className={cn(
              "flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 transition-all bg-white",
              currentIndex === techFeatures.length - 1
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
