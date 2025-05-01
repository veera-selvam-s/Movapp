"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedPageProps {
  children: ReactNode
}

// Page transition variants
const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

export default function AnimatedPage({ children }: AnimatedPageProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="enter"
      exit="exit"
      transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
    >
      {children}
    </motion.div>
  )
}
