import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const conflictImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7"
]

export default function ConflictScene() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.5, 0.25])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.04])

  const textY = useTransform(scrollYProgress, [0, 1], [40, -160])
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.6, 1], [0, 1, 1, 0])

  const imgTranslate = useTransform(scrollYProgress, [0, 1], [0, -250])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 10])

  return (
    <section ref={ref} className="relative w-full h-screen bg-[#1a0b0b] overflow-hidden">

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-900 via-black to-black animate-breathe"
        style={{ opacity: bgOpacity, scale: bgScale }}
      />

      <div className="h-screen sticky top-0 flex items-center justify-center">

        {conflictImages.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="absolute rounded-2xl shadow-2xl opacity-30"
            style={{
              top: `${10 + i * 18}%`,
              left: `${5 + i * 22}%`,
              y: imgTranslate,
              rotate: imgRotate,
              width: `${25 + i * 7}%`
            }}
          />
        ))}

        <motion.h2
          className="text-5xl md:text-7xl font-bold text-red-400 text-center mix-blend-screen"
          style={{ y: textY, opacity: textOpacity }}
        >
          Inner Conflict
        </motion.h2>
      </div>
    </section>
  )
}
