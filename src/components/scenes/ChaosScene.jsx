import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function ChaosScene() {
  const ref = useRef(null)

  // Global scroll relative to this scene
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Background glow breathing
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.45, 0.25])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  // Text transforms
  const textY = useTransform(scrollYProgress, [0, 1], [50, -150])
  const textRotate = useTransform(scrollYProgress, [0, 1], [-2, 2])
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.6, 1], [0, 1, 1, 0])

  // Floating images transforms
  const image1Y = useTransform(scrollYProgress, [0, 1], [-20, 100])
  const image2Y = useTransform(scrollYProgress, [0, 1], [50, -120])
  const image3Y = useTransform(scrollYProgress, [0, 1], [-40, 80])
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 8])

  return (
    <section
      ref={ref}
      className="relative w-full h-screen bg-[#0e0e11] overflow-hidden"
    >
      {/* Breathing background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-black to-black"
        style={{ opacity: glowOpacity, scale: glowScale }}
      />

      {/* Sticky content */}
      <div className="h-screen sticky top-0 flex items-center justify-center">

        {/* Floating Images */}
        <motion.img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          className="absolute w-[35%] top-[20%] left-[5%] rounded-2xl shadow-2xl opacity-30"
          style={{ y: image1Y, rotate: imageRotate }}
        />

        <motion.img
          src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa"
          className="absolute w-[40%] top-[40%] left-[50%] rounded-2xl shadow-2xl opacity-30"
          style={{ y: image2Y, rotate: -imageRotate }}
        />

        <motion.img
          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
          className="absolute w-[25%] top-[70%] left-[30%] rounded-2xl shadow-2xl opacity-25"
          style={{ y: image3Y, rotate: imageRotate }}
        />

        {/* Floating Text */}
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-cyan-300 text-center mix-blend-screen"
          style={{ y: textY, rotate: textRotate, opacity: textOpacity }}
        >
          Who are you<br/>when no one is watching?
        </motion.h2>

      </div>
    </section>
  )
}
