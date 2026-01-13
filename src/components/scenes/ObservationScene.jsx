import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const obsImages = [
  "https://images.unsplash.com/photo-1503264116251-35a269479413",
  "https://images.unsplash.com/photo-1501876725168-00c445821c9e",
  "https://images.unsplash.com/photo-1499084732479-de2c02d45fc4",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c"
]

export default function ObservationScene() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.45, 0.25])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])

  const textY = useTransform(scrollYProgress, [0, 1], [30, -180])
  const textOpacity = useTransform(scrollYProgress, [0, 0.05, 0.8, 1], [0, 1, 1, 0])

  const imgTranslate = useTransform(scrollYProgress, [0, 1], [0, -220])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 8])

  return (
    <section ref={ref} className="relative w-full h-screen bg-[#0b0b2e] overflow-hidden">

      {/* Background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-black animate-breathe"
        style={{ opacity: bgOpacity, scale: bgScale }}
      />

      <div className="h-screen sticky top-0 flex items-center justify-center">

        {obsImages.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="absolute rounded-2xl shadow-2xl opacity-30"
            style={{
              top: `${10 + i * 18}%`,
              left: `${5 + i * 20}%`,
              y: imgTranslate,
              rotate: imgRotate,
              width: `${25 + i * 8}%`
            }}
          />
        ))}

        <motion.h2
          className="text-5xl md:text-7xl font-bold text-purple-300 text-center mix-blend-screen"
          style={{ y: textY, opacity: textOpacity }}
        >
          Observation Mode
        </motion.h2>
      </div>
    </section>
  )
}
