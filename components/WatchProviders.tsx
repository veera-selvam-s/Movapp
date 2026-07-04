"use client"

import { useState, useEffect } from "react"
import { Box, Typography, Chip, Avatar, Skeleton } from "@mui/material"
import { motion, type Variants } from "framer-motion"
import type { MediaType } from "@/lib/types"

interface Provider {
    provider_id: number
    provider_name: string
    logo_path: string
}

interface WatchProvidersProps {
    movieId: number
    mediaType?: MediaType
}

const WatchProviders = ({ movieId, mediaType = "movie" }: WatchProvidersProps) => {
    const [providers, setProviders] = useState<{
        flatrate?: Provider[]
        rent?: Provider[]
        buy?: Provider[]
    } | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchWatchProviders = async () => {
            try {
                const res = await fetch(
                    `/api/tmdb/${mediaType === "tv" ? "tv" : "movie"}/${movieId}/watch/providers`,
                )

                if (!res.ok) {
                    throw new Error("Failed to fetch watch providers")
                }

                const data = await res.json()

                // Get user's country or default to US
                const userCountry = navigator.language.split('-')[1] || "US"

                // Check if providers exist for user's country, otherwise default to US
                const countryProviders = data.results[userCountry] || data.results["US"]

                if (countryProviders) {
                    setProviders({
                        flatrate: countryProviders.flatrate,
                        rent: countryProviders.rent,
                        buy: countryProviders.buy,
                    })
                } else {
                    setProviders(null)
                }
            } catch (error) {
                console.error("Error fetching watch providers:", error)
                setProviders(null)
            } finally {
                setLoading(false)
            }
        }

        fetchWatchProviders()
    }, [movieId, mediaType])

    if (loading) {
        return (
            <Box sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Where to Watch
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {[1, 2, 3].map((i) => (
                        <Box key={i}>
                            <Skeleton variant="text" width={100} height={24} sx={{ mb: 1, bgcolor: "rgba(255,255,255,0.15)" }} />
                            <Box sx={{ display: "flex", gap: 1 }}>
                                {[1, 2, 3, 4].map((j) => (
                                    <Skeleton
                                        key={j}
                                        variant="circular"
                                        width={40}
                                        height={40}
                                        sx={{ bgcolor: "rgba(255,255,255,0.15)" }}
                                    />
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        )
    }

    if (!providers || (!providers.flatrate && !providers.rent && !providers.buy)) {
        return null
    }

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
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            style={{ marginTop: "2rem" }}
        >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Where to Watch
            </Typography>

            {providers.flatrate && (
                <Box sx={{ mb: 2 }}>
                    <motion.div variants={itemVariants}>
                        <Typography variant="subtitle1" sx={{ mb: 1, color: "rgba(255,255,255,0.8)" }}>
                            Stream
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                            {providers.flatrate.map((provider) => (
                                <Chip
                                    key={provider.provider_id}
                                    avatar={
                                        <Avatar
                                            alt={provider.provider_name}
                                            src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                        />
                                    }
                                    label={provider.provider_name}
                                    sx={{
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        color: "#fff",
                                        backdropFilter: "blur(5px)",
                                        "& .MuiChip-avatar": {
                                            width: 24,
                                            height: 24,
                                        },
                                    }}
                                />
                            ))}
                        </Box>
                    </motion.div>
                </Box>
            )}

            {providers.rent && (
                <Box sx={{ mb: 2 }}>
                    <motion.div variants={itemVariants}>
                        <Typography variant="subtitle1" sx={{ mb: 1, color: "rgba(255,255,255,0.8)" }}>
                            Rent
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                            {providers.rent.map((provider) => (
                                <Chip
                                    key={provider.provider_id}
                                    avatar={
                                        <Avatar
                                            alt={provider.provider_name}
                                            src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                        />
                                    }
                                    label={provider.provider_name}
                                    sx={{
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        color: "#fff",
                                        backdropFilter: "blur(5px)",
                                        "& .MuiChip-avatar": {
                                            width: 24,
                                            height: 24,
                                        },
                                    }}
                                />
                            ))}
                        </Box>
                    </motion.div>
                </Box>
            )}

            {providers.buy && (
                <Box>
                    <motion.div variants={itemVariants}>
                        <Typography variant="subtitle1" sx={{ mb: 1, color: "rgba(255,255,255,0.8)" }}>
                            Buy
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                            {providers.buy.map((provider) => (
                                <Chip
                                    key={provider.provider_id}
                                    avatar={
                                        <Avatar
                                            alt={provider.provider_name}
                                            src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                        />
                                    }
                                    label={provider.provider_name}
                                    sx={{
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        color: "#fff",
                                        backdropFilter: "blur(5px)",
                                        "& .MuiChip-avatar": {
                                            width: 24,
                                            height: 24,
                                        },
                                    }}
                                />
                            ))}
                        </Box>
                    </motion.div>
                </Box>
            )}
        </motion.div>
    )
}

export default WatchProviders
