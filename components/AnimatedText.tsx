"use client"

import { motion, type Variants } from "framer-motion"
import type { ElementType } from "react"

interface AnimatedTextProps {
  text: string
  el?: ElementType
  className?: string
  once?: boolean
  delay?: number
}

export default function AnimatedText({
  text,
  el: _Wrapper = "p",
  className,
  once = true,
  delay = 0,
}: AnimatedTextProps) {
  // Split the text into an array of letters
  const words = text.split(" ")

  // Create animation variants
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  }

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
    >
      {words.map((word, index) => (
        <span key={index} style={{ marginRight: "0.25em", display: "inline-block" }}>
          <motion.span className={className} style={{ display: "inline-block" }} variants={child}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  )
}
