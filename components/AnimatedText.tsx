"use client"

import { motion } from "framer-motion"

interface AnimatedTextProps {
  text: string
  el?: keyof JSX.IntrinsicElements
  className?: string
  once?: boolean
  delay?: number
}

const defaultAnimations = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.1,
    },
  },
}

export default function AnimatedText({
  text,
  el: Wrapper = "p",
  className,
  once = true,
  delay = 0,
}: AnimatedTextProps) {
  // Split the text into an array of letters
  const words = text.split(" ")

  // Create animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  }

  const child = {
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
