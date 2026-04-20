"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="py-8 text-center bg-white px-6">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-sm text-gray-400 leading-relaxed"
      >
        This website is for model display and overseas export promotion only.
        <br />
        We are independent dealer, not affiliated with AVATR official.
      </motion.p>
    </footer>
  )
}
