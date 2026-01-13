import { motion, useScroll } from "framer-motion"

export default function ScrollOrb() {
  const { scrollYProgress } = useScroll()

  return (
    <div className="fixed top-6 right-6 z-50">
      <svg width="56" height="56" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#1f2937"
          strokeWidth="6"
          fill="none"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          stroke="#7dd3fc"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          pathLength="1"
          style={{
            pathLength: scrollYProgress,
            rotate: -90,
            transformOrigin: "50% 50%",
            filter: "drop-shadow(0 0 6px rgba(125,211,252,0.6))",
          }}
        />
      </svg>
    </div>
  )
}
