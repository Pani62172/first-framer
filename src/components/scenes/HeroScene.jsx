import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

// Optional: array of hero images
const heroImages = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
]

export default function HeroScene() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Scene-wide transforms
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.45, 0.25])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  const textY = useTransform(scrollYProgress, [0, 1], [30, -150])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, 1, 1, 0])

  // Images parallax transforms
  const imgTranslate = useTransform(scrollYProgress, [0, 1], [0, -200])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 5])

  return (
    <section ref={ref} className="relative w-full h-screen bg-[#05070A] overflow-hidden">
      
      {/* Breathing background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-black to-black animate-breathe"
        style={{ opacity: bgOpacity, scale: bgScale }}
      />

      {/* Sticky content container */}
      <div className="h-screen sticky top-0 flex items-center justify-center">

        {/* Floating images */}
        {heroImages.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="absolute rounded-2xl shadow-2xl opacity-30"
            style={{
              top: `${15 + i * 20}%`,
              left: `${5 + i * 25}%`,
              y: imgTranslate,
              rotate: imgRotate,
              width: `${25 + i * 10}%`
            }}
          />
        ))}

        {/* Floating text */}
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-cyan-300 text-center mix-blend-screen"
          style={{ y: textY, opacity: textOpacity }}
        >
          You are not empty.
        </motion.h1>

      </div>
    </section>
  )
}
