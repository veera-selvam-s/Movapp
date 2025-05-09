"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Box, Typography, Button, Paper, IconButton, CircularProgress, Alert, Menu, MenuItem } from "@mui/material"
import { PlayCircle, Close, SwapHoriz } from "@mui/icons-material"
import { motion } from "framer-motion"

interface StreamingProps {
    movieId: number
    imdbId?: string
    title: string
    type?: "movie" | "tv"
}

interface StreamingServer {
    name: string
    url: (imdbId: string, tmdbId: number, type: "movie" | "tv") => string
}

const StreamingSection = ({ movieId, imdbId, title, type = "movie" }: StreamingProps) => {
    const [activeServer, setActiveServer] = useState(0)
    const [showPlayer, setShowPlayer] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

    console.log('imdbId', imdbId);
    console.log('type', type)

    // Define streaming servers
    const streamingServers: StreamingServer[] = [
        {
            name: "VidSrc",
            url: (imdbId, tmdbId, type) =>
                imdbId ? `https://vidsrc.xyz/embed/${type}/${imdbId}` : `https://vidsrc.xyz/embed/${type}/tmdb/${tmdbId}`,
        },
        {
            name: "2Embed",
            url: (imdbId, tmdbId) =>
                imdbId ? `https://www.2embed.cc/embed/${imdbId}` : `https://www.2embed.cc/embed/tmdb/${tmdbId}`,
        },
        {
            name: "MovPi",
            url: (imdbId, tmdbId) =>
                imdbId ? `https://movpi.xyz/player/${imdbId}` : `https://movpi.xyz/player/tmdb-${tmdbId}`,
        },
        {
            name: "VidAPI",
            url: (imdbId, tmdbId) =>
                imdbId ? `https://vidapi.xyz/watch/${imdbId}` : `https://vidapi.xyz/watch/tmdb-${tmdbId}`,
        },
    ]

    useEffect(() => {
        // Check if IMDb ID is available
        if (!imdbId && showPlayer) {
            setError("IMDb ID not available. Streaming quality may be affected.")
        } else {
            setError(null)
        }
    }, [imdbId, showPlayer])

    const handleStartStreaming = () => {
        setShowPlayer(true)
        setIsLoading(true)
        // Simulate loading delay
        setTimeout(() => setIsLoading(false), 1500)
    }

    const handleClosePlayer = () => {
        setShowPlayer(false)
        setError(null)
    }

    const handleServerMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget)
    }

    const handleServerMenuClose = () => {
        setAnchorEl(null)
    }

    const handleServerSelect = (index: number) => {
        setActiveServer(index)
        setAnchorEl(null)
        if (showPlayer) {
            setIsLoading(true)
            setTimeout(() => setIsLoading(false), 1000)
        }
    }

    // Get current streaming URL
    const currentStreamUrl = streamingServers[activeServer].url(imdbId || "", movieId, type)

    console.log('currentStreamUrl', currentStreamUrl)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: "2rem", marginBottom: "3rem" }}
        >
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
                Stream {type === "movie" ? "Movie" : "TV Show"}
            </Typography>

            {!showPlayer ? (
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        alignItems: { xs: "center", md: "flex-start" },
                        gap: 3,
                        p: 3,
                        bgcolor: "rgba(15, 24, 33, 0.7)",
                        backdropFilter: "blur(10px)",
                        borderRadius: "16px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: { xs: "center", md: "flex-start" },
                            flex: 1,
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: "medium" }}>
                            {title}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: "rgba(255, 255, 255, 0.7)", mb: 3, textAlign: { xs: "center", md: "left" } }}
                        >
                            Stream this {type === "movie" ? "movie" : "TV show"} from external sources. Please note that streaming
                            quality and availability may vary.
                        </Typography>
                        {!imdbId && (
                            <Alert
                                severity="warning"
                                sx={{
                                    mb: 3,
                                    bgcolor: "rgba(237, 108, 2, 0.1)",
                                    color: "rgba(255, 255, 255, 0.9)",
                                    "& .MuiAlert-icon": {
                                        color: "#ed6c02",
                                    },
                                }}
                            >
                                IMDb ID not available. Some streaming sources may not work properly.
                            </Alert>
                        )}
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                variant="contained"
                                startIcon={<PlayCircle />}
                                onClick={handleStartStreaming}
                                sx={{
                                    bgcolor: "#1c7a4c",
                                    "&:hover": {
                                        bgcolor: "#156a3f",
                                    },
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "12px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    boxShadow: "0 4px 20px rgba(28, 122, 76, 0.4)",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                Start Streaming
                            </Button>
                        </motion.div>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            p: 3,
                            bgcolor: "rgba(0, 0, 0, 0.3)",
                            borderRadius: "12px",
                            minWidth: { xs: "100%", md: "300px" },
                        }}
                    >
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "medium" }}>
                            Available Sources
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
                            {streamingServers.map((server, index) => (
                                <Box
                                    key={server.name}
                                    sx={{
                                        p: 2,
                                        bgcolor: index === activeServer ? "rgba(28, 122, 76, 0.3)" : "rgba(255, 255, 255, 0.05)",
                                        borderRadius: "8px",
                                        textAlign: "center",
                                        border:
                                            index === activeServer
                                                ? "1px solid rgba(28, 122, 76, 0.5)"
                                                : "1px solid rgba(255, 255, 255, 0.1)",
                                        minWidth: "120px",
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            bgcolor: index === activeServer ? "rgba(28, 122, 76, 0.4)" : "rgba(255, 255, 255, 0.1)",
                                        },
                                    }}
                                    onClick={() => setActiveServer(index)}
                                >
                                    <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                        {server.name}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Box>
            ) : (
                <Box sx={{ position: "relative" }}>
                    <Paper
                        elevation={3}
                        sx={{
                            bgcolor: "#000",
                            borderRadius: "12px",
                            overflow: "hidden",
                            position: "relative",
                        }}
                    >
                        <Box sx={{ position: "relative" }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    bgcolor: "rgba(15, 24, 33, 0.9)",
                                    p: 1,
                                }}
                            >
                                <Button
                                    variant="text"
                                    startIcon={<SwapHoriz />}
                                    onClick={handleServerMenuClick}
                                    sx={{
                                        color: "#fff",
                                        textTransform: "none",
                                        "&:hover": {
                                            bgcolor: "rgba(255, 255, 255, 0.1)",
                                        },
                                    }}
                                >
                                    {streamingServers[activeServer].name}
                                </Button>

                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl)}
                                    onClose={handleServerMenuClose}
                                    PaperProps={{
                                        sx: {
                                            bgcolor: "rgba(15, 24, 33, 0.95)",
                                            backdropFilter: "blur(10px)",
                                            border: "1px solid rgba(255, 255, 255, 0.1)",
                                            borderRadius: "8px",
                                            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                                        },
                                    }}
                                >
                                    {streamingServers.map((server, index) => (
                                        <MenuItem
                                            key={server.name}
                                            onClick={() => handleServerSelect(index)}
                                            selected={index === activeServer}
                                            sx={{
                                                color: "#fff",
                                                "&.Mui-selected": {
                                                    bgcolor: "rgba(28, 122, 76, 0.3)",
                                                },
                                                "&:hover": {
                                                    bgcolor: "rgba(255, 255, 255, 0.1)",
                                                },
                                            }}
                                        >
                                            {server.name}
                                        </MenuItem>
                                    ))}
                                </Menu>

                                <IconButton onClick={handleClosePlayer} sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
                                    <Close />
                                </IconButton>
                            </Box>

                            {error && (
                                <Alert
                                    severity="warning"
                                    sx={{
                                        borderRadius: 0,
                                        bgcolor: "rgba(237, 108, 2, 0.1)",
                                        color: "rgba(255, 255, 255, 0.9)",
                                        "& .MuiAlert-icon": {
                                            color: "#ed6c02",
                                        },
                                    }}
                                >
                                    {error}
                                </Alert>
                            )}

                            <Box sx={{ position: "relative", paddingTop: "56.25%", width: "100%" }}>
                                {isLoading ? (
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "100%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            bgcolor: "#000",
                                        }}
                                    >
                                        <CircularProgress sx={{ color: "#1c7a4c" }} />
                                    </Box>
                                ) : (
                                    <iframe
                                        src={currentStreamUrl}
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        allowFullScreen
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "100%",
                                            backgroundColor: "#000",
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    </Paper>

                    <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
                            Currently streaming from:{" "}
                            <span style={{ color: "#1c7a4c", fontWeight: "bold" }}>{streamingServers[activeServer].name}</span>
                        </Typography>

                        <Button
                            variant="text"
                            size="small"
                            onClick={() => {
                                setActiveServer((activeServer + 1) % streamingServers.length)
                                setIsLoading(true)
                                setTimeout(() => setIsLoading(false), 1000)
                            }}
                            sx={{
                                color: "#1c7a4c",
                                textTransform: "none",
                                "&:hover": {
                                    bgcolor: "rgba(28, 122, 76, 0.1)",
                                },
                            }}
                        >
                            Try another server
                        </Button>
                    </Box>
                </Box>
            )}
        </motion.div>
    )
}

export default StreamingSection
