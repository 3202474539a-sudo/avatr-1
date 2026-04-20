"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ModelColor {
  id: string
  name: string
  color: string
  image: string
}

interface CarModel {
  id: string
  name: string
  subtitle: string
  colors: ModelColor[]
}

const carModels: CarModel[] = [
  {
    id: "06",
    name: "AVATR 06",
    subtitle: "Elegant Agility, Urban Spirit",
    colors: [
      { id: "black", name: "Cosmic Black", color: "#000000", image: "https://i.imgur.com/l6iY9NS.jpeg" },
      { id: "gray", name: "Nebula Gray", color: "#666666", image: "https://i.imgur.com/LvFjPWc.jpeg" },
      { id: "purple", name: "Aurora Purple", color: "#9370DB", image: "https://i.imgur.com/v2Mh81J.jpeg" },
      { id: "white", name: "Pearl White", color: "#ffffff", image: "https://i.imgur.com/lVgjw6K.jpeg" },
      { id: "violet", name: "Cosmic Violet", color: "#7851a9", image: "https://i.imgur.com/v2Mh81J.jpeg" },
      { id: "red", name: "Flame Red", color: "#b92222", image: "https://i.imgur.com/1R9GmB4.jpeg" },
    ],
  },
  {
    id: "06T",
    name: "AVATR 06T",
    subtitle: "Boundless Exploration, Freedom of Choice",
    colors: [
      { id: "black", name: "Stellar Black", color: "#000000", image: "https://i.imgur.com/DBUYWtq.jpeg" },
      { id: "gray", name: "Nebula Gray", color: "#666666", image: "https://i.imgur.com/g3DXz17.jpeg" },
      { id: "white", name: "Pearl White", color: "#ffffff", image: "https://i.imgur.com/tjRNPt8.jpeg" },
      { id: "purple", name: "Aurora Purple", color: "#9370DB", image: "https://i.imgur.com/7qYYJGr.jpeg" },
      { id: "blue", name: "Ocean Blue", color: "#4ea8ff", image: "https://i.imgur.com/7qYYJGr.jpeg" },
      { id: "gold", name: "Champagne Gold", color: "#b8860b", image: "https://i.imgur.com/7iCPyol.jpeg" },
    ],
  },
  {
    id: "07",
    name: "AVATR 07",
    subtitle: "Dynamic Pioneer, Future Forward",
    colors: [
      { id: "gray", name: "Nebula Gray", color: "#777777", image: "https://i.imgur.com/chx3c0x.jpeg" },
      { id: "beige", name: "Warm Sand", color: "#f5f5dc", image: "https://i.imgur.com/nhKDHEQ.jpeg" },
      { id: "black", name: "Stellar Black", color: "#222222", image: "https://i.imgur.com/uIZgWs3.jpeg" },
      { id: "blue", name: "Ocean Blue", color: "#4ea8ff", image: "https://i.imgur.com/6kwWQzB.jpeg" },
      { id: "purple", name: "Aurora Purple", color: "#9370DB", image: "https://i.imgur.com/UbpkmDR.jpeg" },
    ],
  },
  {
    id: "11",
    name: "AVATR 11",
    subtitle: "Intelligent Luxury, Redefined",
    colors: [
      { id: "gold", name: "Champagne Gold", color: "#daa520", image: "https://i.imgur.com/gK0210P.jpeg" },
      { id: "white", name: "Pearl White", color: "#ffffff", image: "https://i.imgur.com/QQ4UeAO.jpeg" },
      { id: "silver", name: "Starlight Silver", color: "#666666", image: "https://i.imgur.com/jp6xGS6.jpeg" },
      { id: "black", name: "Stellar Black", color: "#000000", image: "https://i.imgur.com/EIrN3Bl.jpeg" },
      { id: "darkgray", name: "Deep Space Gray", color: "#333333", image: "https://i.imgur.com/wzNd9U3.jpeg" },
      { id: "gray", name: "Nebula Gray", color: "#888888", image: "https://i.imgur.com/lBN5Tqe.jpeg" },
    ],
  },
  {
    id: "12",
    name: "AVATR 12",
    subtitle: "Tech Aesthetics, Ultimate Experience",
    colors: [
      { id: "white", name: "Pearl White", color: "#ffffff", image: "https://i.imgur.com/b9SKJXD.jpeg" },
      { id: "silver", name: "Starlight Silver", color: "#666666", image: "https://i.imgur.com/E5GctaY.jpeg" },
      { id: "black", name: "Stellar Black", color: "#000000", image: "https://i.imgur.com/ZPeifdj.jpeg" },
      { id: "purple", name: "Aurora Purple", color: "#9370DB", image: "https://i.imgur.com/pogJugo.jpeg" },
      { id: "gray", name: "Nebula Gray", color: "#888888", image: "https://i.imgur.com/RLEkwA1.jpeg" },
    ],
  },
  {
    id: "011",
    name: "AVATR 011",
    subtitle: "Flagship Excellence, Premium Choice",
    colors: [
      { id: "black", name: "Stellar Black", color: "#000000", image: "https://i.imgur.com/TjeQRJt.jpeg" },
    ],
  },
  {
    id: "012",
    name: "AVATR 012",
    subtitle: "Ultimate Luxury, Pinnacle Design",
    colors: [
      { id: "silver", name: "Starlight Silver", color: "#888888", image: "https://i.imgur.com/12fIw1z.jpeg" },
    ],
  },
]

export function ModelSelector() {
  const [selectedModel, setSelectedModel] = useState(carModels[0])
  const [selectedColor, setSelectedColor] = useState(carModels[0].colors[0])
  const tabsRef = useRef<HTMLDivElement>(null)

  const handleModelChange = useCallback((model: CarModel) => {
    setSelectedModel(model)
    setSelectedColor(model.colors[0])
  }, [])

  return (
    <section id="models" className="px-5 pb-16 bg-white">
      {/* Model Tabs - Horizontal scrollable */}
      <div
        ref={tabsRef}
        className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar"
      >
        {carModels.map((model, index) => (
          <motion.button
            key={model.id}
            onClick={() => handleModelChange(model)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className={cn(
              "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap",
              selectedModel.id === model.id
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
            whileTap={{ scale: 0.98 }}
          >
            {model.name}
          </motion.button>
        ))}
      </div>

      {/* Car Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedModel.id + selectedColor.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6"
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={selectedColor.image}
              alt={`${selectedModel.name} - ${selectedColor.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 100vw"
              priority
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Model Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8"
            >
              <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                {selectedModel.name}
              </h3>
              <p className="mt-1 text-white/80 text-sm sm:text-base font-light">
                {selectedModel.subtitle}
              </p>
            </motion.div>

            {/* Color Name Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute bottom-5 sm:bottom-8 right-5 sm:right-8"
            >
              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-xs sm:text-sm font-medium">
                {selectedColor.name}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Color Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-6"
      >
        <div className="flex gap-3">
          {selectedModel.colors.map((color, index) => (
            <motion.button
              key={color.id}
              onClick={() => setSelectedColor(color)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className={cn(
                "relative w-9 h-9 rounded-full shadow-sm transition-all duration-300",
                selectedColor.id === color.id
                  ? "ring-2 ring-offset-2 ring-black ring-offset-white scale-110"
                  : "hover:scale-105"
              )}
              style={{ backgroundColor: color.color }}
              whileTap={{ scale: 0.95 }}
              title={color.name}
            >
              {color.color === "#ffffff" && (
                <span className="absolute inset-0 rounded-full border border-gray-200" />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
