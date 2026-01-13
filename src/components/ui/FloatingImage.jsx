import { motion, useScroll, useTransform } from "framer-motion"

export default function FloatingImage({ src, top, left, speed = 0.3, rotate = 0 }) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * -300])

  return (
    <motion.img
      src={src}
      className="absolute rounded-2xl shadow-2xl"
      style={{ top, left, y, rotate }}
    />
  )
}
