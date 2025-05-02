"use client"

import { Box, Skeleton } from "@mui/material"
import { motion } from "framer-motion"

interface SkeletonLoaderProps {
    type: "movie" | "hero" | "detail" | "person" | "cast" | "grid"
    count?: number
}

export default function SkeletonLoader({ type, count = 5 }: SkeletonLoaderProps) {
    const pulseAnimation = {
        initial: { opacity: 0.6 },
        animate: {
            opacity: [0.6, 1, 0.6],
            transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
            },
        },
    }

    switch (type) {
        case "hero":
            return (
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={pulseAnimation}
                    style={{ width: "100%", height: "90vh", position: "relative" }}
                >
                    <Skeleton
                        variant="rectangular"
                        width="100%"
                        height="100%"
                        sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: "0" }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            bottom: "10%",
                            left: "5%",
                            width: { xs: "90%", md: "50%" },
                            zIndex: 2,
                        }}
                    >
                        <Skeleton
                            variant="text"
                            width="80%"
                            height={80}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 2 }}
                        />
                        <Skeleton
                            variant="text"
                            width="100%"
                            height={20}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                        />
                        <Skeleton
                            variant="text"
                            width="95%"
                            height={20}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                        />
                        <Skeleton
                            variant="text"
                            width="90%"
                            height={20}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 3 }}
                        />
                        <Box sx={{ display: "flex", gap: 2 }}>
                            <Skeleton
                                variant="rectangular"
                                width={150}
                                height={50}
                                sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "12px" }}
                            />
                            <Skeleton
                                variant="rectangular"
                                width={150}
                                height={50}
                                sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "12px" }}
                            />
                        </Box>
                    </Box>
                </motion.div>
            )

        case "movie":
            return (
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={pulseAnimation}
                    style={{ width: "100%", height: "100%" }}
                >
                    <Skeleton
                        variant="rectangular"
                        width="100%"
                        height={0}
                        sx={{ paddingTop: "150%", bgcolor: "rgba(255,255,255,0.1)", borderRadius: "16px" }}
                    />
                    <Box sx={{ pt: 1.5 }}>
                        <Skeleton
                            variant="text"
                            width="80%"
                            height={24}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                        />
                        <Skeleton
                            variant="text"
                            width="60%"
                            height={20}
                            sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                        />
                    </Box>
                </motion.div>
            )

        case "detail":
            return (
                <Box sx={{ width: "100%" }}>
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={pulseAnimation}
                        style={{ width: "100%" }}
                    >
                        {/* Backdrop */}
                        <Skeleton
                            variant="rectangular"
                            width="100%"
                            height="70vh"
                            sx={{ bgcolor: "rgba(255,255,255,0.1)" }}
                        />

                        {/* Content */}
                        <Box sx={{ mt: -20, position: "relative", zIndex: 2, px: { xs: 2, md: 8 } }}>
                            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
                                {/* Poster */}
                                <Skeleton
                                    variant="rectangular"
                                    width={{ xs: "70%", sm: "40%", md: "25%" }}
                                    height={0}
                                    sx={{
                                        paddingTop: { xs: "105%", sm: "60%", md: "37.5%" },
                                        bgcolor: "rgba(255,255,255,0.15)",
                                        borderRadius: "16px",
                                        mx: { xs: "auto", md: 0 },
                                    }}
                                />

                                {/* Details */}
                                <Box sx={{ flex: 1 }}>
                                    <Skeleton
                                        variant="text"
                                        width="70%"
                                        height={60}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 2 }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        width="40%"
                                        height={30}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 2 }}
                                    />
                                    <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                                        {[1, 2, 3].map((i) => (
                                            <Skeleton
                                                key={i}
                                                variant="rectangular"
                                                width={80}
                                                height={32}
                                                sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "16px" }}
                                            />
                                        ))}
                                    </Box>
                                    <Skeleton
                                        variant="text"
                                        width="100%"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        width="95%"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        width="90%"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 3 }}
                                    />
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <Skeleton
                                            variant="rectangular"
                                            width={150}
                                            height={50}
                                            sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "12px" }}
                                        />
                                        <Skeleton
                                            variant="rectangular"
                                            width={150}
                                            height={50}
                                            sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "12px" }}
                                        />
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </motion.div>
                </Box>
            )

        case "person":
            return (
                <Box sx={{ width: "100%" }}>
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={pulseAnimation}
                        style={{ width: "100%" }}
                    >
                        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
                            {/* Profile Image */}
                            <Skeleton
                                variant="rectangular"
                                width={{ xs: "70%", sm: "40%", md: "25%" }}
                                height={0}
                                sx={{
                                    paddingTop: { xs: "105%", sm: "60%", md: "37.5%" },
                                    bgcolor: "rgba(255,255,255,0.15)",
                                    borderRadius: "16px",
                                    mx: { xs: "auto", md: 0 },
                                }}
                            />

                            {/* Details */}
                            <Box sx={{ flex: 1 }}>
                                <Skeleton
                                    variant="text"
                                    width="70%"
                                    height={60}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 2 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="40%"
                                    height={30}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 2 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="100%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="95%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="90%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 1 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="85%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 3 }}
                                />
                            </Box>
                        </Box>
                    </motion.div>
                </Box>
            )

        case "cast":
            return (
                <Box sx={{ width: "100%" }}>
                    <Skeleton
                        variant="text"
                        width={100}
                        height={40}
                        sx={{ bgcolor: "rgba(255,255,255,0.15)", mb: 3 }}
                    />
                    <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 2 }}>
                        {Array.from({ length: 6 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial="initial"
                                animate="animate"
                                variants={pulseAnimation}
                                style={{ flex: "0 0 auto", width: "150px" }}
                            >
                                <Skeleton
                                    variant="rectangular"
                                    width={150}
                                    height={225}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: "8px", mb: 1 }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="80%"
                                    height={24}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="60%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                                />
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            )

        case "grid":
            return (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "repeat(1, 1fr)",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)",
                            lg: "repeat(4, 1fr)",
                            xl: "repeat(5, 1fr)",
                        },
                        gap: 3,
                        width: "100%",
                    }}
                >
                    {Array.from({ length: count }).map((_, i) => (
                        <motion.div
                            key={i}
                            initial="initial"
                            animate="animate"
                            variants={pulseAnimation}
                            style={{ width: "100%" }}
                        >
                            <Skeleton
                                variant="rectangular"
                                width="100%"
                                height={0}
                                sx={{ paddingTop: "150%", bgcolor: "rgba(255,255,255,0.1)", borderRadius: "16px" }}
                            />
                            <Box sx={{ pt: 1.5 }}>
                                <Skeleton
                                    variant="text"
                                    width="80%"
                                    height={24}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                                />
                                <Skeleton
                                    variant="text"
                                    width="60%"
                                    height={20}
                                    sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                                />
                            </Box>
                        </motion.div>
                    ))}
                </Box>
            )

        default:
            return null
    }
}
