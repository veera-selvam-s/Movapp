"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button, Menu, MenuItem, ListItemText, Typography, Box, Grid, CircularProgress } from "@mui/material"
import { KeyboardArrowDown } from "@mui/icons-material"
import Link from "next/link"
import { motion } from "framer-motion"

interface Genre {
    id: number
    name: string
}

const GenreMenu = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [genres, setGenres] = useState<Genre[]>([])
    const [loading, setLoading] = useState(true)
    const open = Boolean(anchorEl)

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/genre/movie/list?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
                )

                if (!res.ok) {
                    throw new Error("Failed to fetch genres")
                }

                const data = await res.json()
                setGenres(data.genres)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching genres:", error)
                setLoading(false)
            }
        }

        fetchGenres()
    }, [])

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget)
    }

    const handleClose = () => {
        setAnchorEl(null)
    }

    // Group genres into columns
    const columnCount = 3
    const itemsPerColumn = Math.ceil(genres.length / columnCount)
    const columns = Array.from({ length: columnCount }, (_, i) =>
        genres.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn),
    )

    return (
        <>
            <Button
                onClick={handleClick}
                endIcon={<KeyboardArrowDown />}
                sx={{
                    color: "#fff",
                    textTransform: "none",
                    "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                    },
                }}
            >
                <Typography variant="body2">Categories</Typography>
            </Button>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        mt: 1.5,
                        width: { xs: "90vw", sm: 600 },
                        maxWidth: "90vw",
                        backgroundColor: "rgba(15, 24, 33, 0.95)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        overflow: "hidden",
                        p: 2,
                    },
                }}
                transformOrigin={{ horizontal: "center", vertical: "top" }}
                anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
            >
                <Typography
                    variant="subtitle1"
                    sx={{
                        fontWeight: "bold",
                        mb: 2,
                        color: "#fff",
                        textAlign: "center",
                        position: "relative",
                        "&:after": {
                            content: '""',
                            position: "absolute",
                            bottom: "-5px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "40px",
                            height: "2px",
                            backgroundColor: "#1c7a4c",
                            borderRadius: "2px",
                        },
                    }}
                >
                    Movie Categories
                </Typography>

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                        <CircularProgress size={30} sx={{ color: "#1c7a4c" }} />
                    </Box>
                ) : (
                    <Grid container spacing={2}>
                        {columns.map((column, colIndex) => (
                            <Grid item xs={12} sm={4} key={colIndex}>
                                {column.map((genre) => (
                                    <Link
                                        href={`/category/${genre.id}`}
                                        key={genre.id}
                                        style={{ textDecoration: "none" }}
                                        onClick={handleClose}
                                    >
                                        <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.98 }}>
                                            <MenuItem
                                                sx={{
                                                    color: "#fff",
                                                    borderRadius: "8px",
                                                    mb: 0.5,
                                                    "&:hover": {
                                                        backgroundColor: "rgba(28, 122, 76, 0.2)",
                                                    },
                                                }}
                                            >
                                                <ListItemText primary={genre.name} />
                                            </MenuItem>
                                        </motion.div>
                                    </Link>
                                ))}
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Menu>
        </>
    )
}

export default GenreMenu

