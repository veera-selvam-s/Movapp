"use client"

import { Typography, Box, useMediaQuery, useTheme } from "@mui/material"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import MovieCard from "./MovieCard"
import type { Movie } from "@/lib/types"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/effect-coverflow"

interface MovieSectionProps {
  title: string
  movies: Movie[]
}

const MovieSection = ({ title, movies }: MovieSectionProps) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.down("md"))
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const getSlidesPerView = () => {
    if (isMobile) return 1.5
    if (isTablet) return 2.5
    return 5
  }

  const titleVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      style={{ marginBottom: "3rem" }}
    >
      <motion.div variants={titleVariants}>
        <Typography
          variant="h5"
          component="h2"
          sx={{
            color: "#fff",
            fontWeight: "bold",
            mb: 3,
            pl: { xs: 1, md: 0 },
            fontSize: { xs: "1.5rem", md: "1.75rem" },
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
          {title}
        </Typography>
      </motion.div>

      <Box sx={{ mt: 4 }}>
        <Swiper
          modules={[Navigation, Pagination, EffectCoverflow]}
          spaceBetween={20}
          slidesPerView={getSlidesPerView()}
          navigation
          pagination={{ clickable: true, dynamicBullets: true }}
          effect={isMobile ? "coverflow" : undefined}
          coverflowEffect={{
            rotate: 10,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          style={{ padding: "10px 5px 40px 5px" }}
        >
          {movies.map((movie, index) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </motion.div>
  )
}

export default MovieSection
