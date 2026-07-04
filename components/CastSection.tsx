"use client"

import { Box, Typography, Grid } from "@mui/material"
import { motion, type Variants } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"
import { useInView } from "framer-motion"
import Link from "next/link"

interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}

interface CastSectionProps {
  cast: CastMember[]
}

const CastSection = ({ cast }: CastSectionProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <motion.div variants={itemVariants}>
        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: "bold",
            position: "relative",
            display: "inline-block",
            "&:after": {
              content: '""',
              position: "absolute",
              bottom: "-8px",
              left: 0,
              width: "60px",
              height: "3px",
              backgroundColor: "#1c7a4c",
              borderRadius: "2px",
            },
          }}
        >
          Cast
        </Typography>
      </motion.div>

      <Grid container spacing={2} justifyContent={'center'}>
        {cast.map((person) => (
          <Grid item key={person.id} xs={6} sm={4} md={2}>
            <Link href={`/person/${person.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <motion.div variants={itemVariants}>
                <motion.div
                  whileHover={{
                    y: -10,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
                  }}
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "rgba(255,255,255,0.05)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Box sx={{ position: "relative", height:"350px", minWidth: "200px" }}>
                    <Image
                      src={
                        person.profile_path
                          ? `https://image.tmdb.org/t/p/w300${person.profile_path}`
                          : "/placeholder.svg"
                      }
                      alt={person.name}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box sx={{ p: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                      {person.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                      {person.character}
                    </Typography>
                  </Box>
                </motion.div>
              </motion.div>
            </Link>
          </Grid>
        ))}
      </Grid>
    </motion.div>
  )
}

export default CastSection
