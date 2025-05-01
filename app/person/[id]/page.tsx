"use client"

import { useState, useEffect } from "react"
import { Container, Typography, Box, Grid, CircularProgress, Chip } from "@mui/material"
import Image from "next/image"
import { useParams } from "next/navigation"
import AnimatedPage from "@/components/AnimatedPage"
import MovieCard from "@/components/MovieCard"
import AnimatedText from "@/components/AnimatedText"
import { motion } from "framer-motion"

interface Person {
    id: number
    name: string
    profile_path: string | null
    biography: string
    birthday: string | null
    place_of_birth: string | null
    known_for_department: string
    gender: number
}

interface Credit {
    id: number
    title: string
    poster_path: string | null
    vote_average: number
    release_date: string
    character?: string
    job?: string
    department?: string
}

export default function PersonPage() {
    const { id } = useParams()
    const [person, setPerson] = useState<Person | null>(null)
    const [credits, setCredits] = useState<Credit[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchPersonDetails = async () => {
            try {
                const [personRes, creditsRes] = await Promise.all([
                    fetch(`https://api.themoviedb.org/3/person/${id}?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`),
                    fetch(
                        `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
                    ),
                ])

                if (!personRes.ok || !creditsRes.ok) {
                    throw new Error("Failed to fetch person details")
                }

                const [personData, creditsData] = await Promise.all([personRes.json(), creditsRes.json()])

                setPerson(personData)

                // Combine cast and crew, sort by popularity, and remove duplicates
                const allCredits = [...creditsData.cast, ...creditsData.crew]
                const uniqueCredits = Array.from(new Map(allCredits.map((credit) => [credit.id, credit])).values())

                // Sort by release date (newest first)
                const sortedCredits = uniqueCredits.sort((a, b) => {
                    if (!a.release_date) return 1
                    if (!b.release_date) return -1
                    return new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
                })

                setCredits(sortedCredits)
                setLoading(false)
            } catch (error) {
                console.error("Error fetching person details:", error)
                setLoading(false)
            }
        }

        fetchPersonDetails()
    }, [id])

    if (loading) {
        return (
            <Box
                sx={{
                    bgcolor: "#0f1821",
                    minHeight: "100vh",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress sx={{ color: "#1c7a4c" }} />
            </Box>
        )
    }

    if (!person) {
        return (
            <Box
                sx={{
                    bgcolor: "#0f1821",
                    minHeight: "100vh",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Typography variant="h5">Person not found</Typography>
            </Box>
        )
    }

    const profileUrl = person.profile_path ? `https://image.tmdb.org/t/p/w500${person.profile_path}` : "/placeholder.svg"

    const getGender = (gender: number) => {
        switch (gender) {
            case 1:
                return "Female"
            case 2:
                return "Male"
            default:
                return "Not specified"
        }
    }

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Unknown"
        const date = new Date(dateString)
        return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    }

    const calculateAge = (birthday: string | null) => {
        if (!birthday) return null

        const birthDate = new Date(birthday)
        const today = new Date()

        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--
        }

        return age
    }

    const age = calculateAge(person.birthday)

    return (
            <AnimatedPage>
                <Container maxWidth="xl" sx={{ py: 6 }}>
                    <Grid container spacing={4}>
                        {/* Profile Image */}
                        <Grid item xs={12} md={3}>
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                                <Box
                                    sx={{
                                        borderRadius: "16px",
                                        overflow: "hidden",
                                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
                                        position: "relative",
                                        aspectRatio: "2/3",
                                        width: "100%",
                                        maxWidth: { xs: "250px", md: "100%" },
                                        mx: { xs: "auto", md: 0 },
                                    }}
                                >
                                    <Image src={profileUrl || "/placeholder.svg"} alt={person.name} fill style={{ objectFit: "cover" }} />
                                </Box>

                                <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                            Known For
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                            {person.known_for_department}
                                        </Typography>
                                    </Box>

                                    {person.birthday && (
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                                Birthday
                                            </Typography>
                                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                {formatDate(person.birthday)} {age !== null && `(${age} years old)`}
                                            </Typography>
                                        </Box>
                                    )}

                                    {person.place_of_birth && (
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                                Place of Birth
                                            </Typography>
                                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                {person.place_of_birth}
                                            </Typography>
                                        </Box>
                                    )}

                                    <Box>
                                        <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                            Gender
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                            {getGender(person.gender)}
                                        </Typography>
                                    </Box>
                                </Box>
                            </motion.div>
                        </Grid>

                        {/* Details */}
                        <Grid item xs={12} md={9}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <Typography
                                    variant="h3"
                                    component="h1"
                                    sx={{
                                        fontWeight: "bold",
                                        mb: 4,
                                        fontSize: { xs: "2rem", md: "2.5rem" },
                                    }}
                                >
                                    <AnimatedText text={person.name} />
                                </Typography>

                                {person.biography && (
                                    <>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                            Biography
                                        </Typography>
                                        <Typography variant="body1" sx={{ mb: 6, lineHeight: 1.7, fontSize: "1rem" }}>
                                            {person.biography || "No biography available."}
                                        </Typography>
                                    </>
                                )}

                                {/* Filmography */}
                                <Typography
                                    variant="h5"
                                    sx={{
                                        mb: 4,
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
                                    Filmography
                                </Typography>

                                {credits.length > 0 ? (
                                    <Grid container spacing={3}>
                                        {credits.slice(0, 12).map((credit, index) => (
                                            <Grid item key={`${credit.id}-${index}`} xs={6} sm={4} md={3} lg={3}>
                                                <Box sx={{ position: "relative" }}>
                                                    <MovieCard movie={credit} index={index} />
                                                    {(credit.character || credit.job) && (
                                                        <Chip
                                                            label={credit.character || credit.job}
                                                            size="small"
                                                            sx={{
                                                                position: "absolute",
                                                                bottom: 10,
                                                                left: 10,
                                                                bgcolor: "rgba(28, 122, 76, 0.9)",
                                                                color: "#fff",
                                                                zIndex: 10,
                                                                maxWidth: "90%",
                                                                "& .MuiChip-label": {
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    whiteSpace: "nowrap",
                                                                },
                                                            }}
                                                        />
                                                    )}
                                                </Box>
                                            </Grid>
                                        ))}
                                    </Grid>
                                ) : (
                                    <Typography variant="body1">No known movies.</Typography>
                                )}
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </AnimatedPage>
    )
}
