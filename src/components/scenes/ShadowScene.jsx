import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const shadowImages = [
  "https://images.unsplash.com/photo-1499084732479-de2c02d45fc4",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
]

export default function ShadowScene() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.4, 0.2])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])

  const textY = useTransform(scrollYProgress, [0, 1], [50, -140])
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.6, 1], [0, 1, 1, 0])

  const imgTranslate = useTransform(scrollYProgress, [0, 1], [0, -200])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 6])

  return (
    <section ref={ref} className="relative w-full h-screen bg-[#05050a] overflow-hidden">

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black animate-breathe"
        style={{ opacity: bgOpacity, scale: bgScale }}
      />

      <div className="h-screen sticky top-0 flex items-center justify-center">

        {shadowImages.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="absolute rounded-2xl shadow-2xl opacity-25"
            style={{
              top: `${10 + i * 20}%`,
              left: `${5 + i * 25}%`,
              y: imgTranslate,
              rotate: imgRotate,
              width: `${25 + i * 8}%`
            }}
          />
        ))}

        <motion.h2
          className="text-5xl md:text-7xl font-bold text-gray-300 text-center mix-blend-screen"
          style={{ y: textY, opacity: textOpacity }}
        >
          Shadows Within
        </motion.h2>
      </div>
    </section>
  )
}
