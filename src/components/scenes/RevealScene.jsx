import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const unfoldImages = [
  "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  "https://images.unsplash.com/photo-1501876725168-00c445821c9e"
]

export default function UnfoldedScene() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.45, 0.25])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  const textY = useTransform(scrollYProgress, [0, 1], [100, -200])
  const textOpacity = useTransform(scrollYProgress, [0, 0.05, 0.8, 1], [0, 1, 1, 0])

  const imgTranslate = useTransform(scrollYProgress, [0, 1], [0, -260])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 10])

  return (
    <section ref={ref} className="relative w-full h-screen bg-[#0b0b0d] overflow-hidden">

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-black to-black animate-breathe"
        style={{ opacity: bgOpacity, scale: bgScale }}
      />

      <div className="h-screen sticky top-0 flex flex-col items-center justify-center">

        {unfoldImages.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="absolute rounded-2xl shadow-2xl opacity-25"
            style={{
              top: `${10 + i * 15}%`,
              left: `${5 + i * 20}%`,
              y: imgTranslate,
              rotate: imgRotate,
              width: `${25 + i * 7}%`
            }}
          />
        ))}

        <motion.h1
          className="text-6xl md:text-8xl font-bold text-indigo-300 text-center mix-blend-screen"
          style={{ y: textY, opacity: textOpacity }}
        >
          Unfold Your Alter Ego
        </motion.h1>
      </div>
    </section>
  )
}
