"use client"

import { Typography, Box, useMediaQuery, useTheme } from "@mui/material"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

interface Celebrity {
    id: number
    name: string
    profile_path: string | null
    known_for_department: string
    popularity: number
}

interface CelebritySectionProps {
    title: string
    celebrities: Celebrity[]
}

const CelebritySection = ({ title, celebrities }: CelebritySectionProps) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
    const isTablet = useMediaQuery(theme.breakpoints.down("md"))
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.2 })

    const getSlidesPerView = () => {
        if (isMobile) return 2.5
        if (isTablet) return 3.5
        return 6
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
                    modules={[Navigation, Pagination]}
                    spaceBetween={20}
                    slidesPerView={getSlidesPerView()}
                    navigation
                    pagination={{ clickable: true, dynamicBullets: true }}
                    style={{ padding: "10px 5px 40px 5px" }}
                >
                    {celebrities.map((celebrity, index) => (
                        <SwiperSlide key={celebrity.id}>
                            <Link href={`/person/${celebrity.id}`} style={{ textDecoration: "none" }}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                    }}
                                    whileHover={{
                                        y: -10,
                                        boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.5)",
                                    }}
                                    style={{
                                        borderRadius: "12px",
                                        overflow: "hidden",
                                        backgroundColor: "rgba(15, 24, 33, 0.7)",
                                        backdropFilter: "blur(10px)",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        height: "100%",
                                    }}
                                >
                                    <Box sx={{ position: "relative", paddingTop: "150%", overflow: "hidden" }}>
                                        <Image
                                            src={
                                                celebrity.profile_path
                                                    ? `https://image.tmdb.org/t/p/w500${celebrity.profile_path}`
                                                    : "/placeholder.svg"
                                            }
                                            alt={celebrity.name}
                                            fill
                                            style={{ objectFit: "cover" }}
                                        />
                                    </Box>
                                    <Box sx={{ p: 2 }}>
                                        <Typography
                                            variant="h6"
                                            component="div"
                                            sx={{
                                                color: "#fff",
                                                fontWeight: "bold",
                                                fontSize: "0.95rem",
                                                mb: 1,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {celebrity.name}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: "rgba(255,255,255,0.7)",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {celebrity.known_for_department}
                                        </Typography>
                                    </Box>
                                </motion.div>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Box>
        </motion.div>
    )
}

export default CelebritySection
