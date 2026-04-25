"use client";

import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Chip,
  Rating,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { Add, Favorite, ExpandMore } from "@mui/icons-material";
import Image from "next/image";
import { useParams } from "next/navigation";
import AnimatedPage from "@/components/AnimatedPage";
import CastSection from "@/components/CastSection";
import MovieTrailer from "@/components/MovieTrailer";
import WatchProviders from "@/components/WatchProviders";
import SkeletonLoader from "@/components/SkeletonLoader";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavorites,
  removeFromFavorites,
} from "@/redux/features/movieSlice";
import type { RootState } from "@/redux/store";
import { motion } from "framer-motion";
import StreamingSection from "@/components/StreamingSection";

interface TVShowDetail {
  id: number;
  name: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  overview: string;
  first_air_date: string;
  last_air_date?: string;
  number_of_seasons?: number;
  number_of_episodes?: number;
  episode_run_time?: number[];
  tagline?: string;
  genres?: { id: number; name: string }[];
  created_by?: { id: number; name: string }[];
  credits?: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string;
    }[];
    crew: {
      id: number;
      name: string;
      job: string;
      department: string;
    }[];
  };
  videos?: {
    results: {
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
  external_ids?: {
    imdb_id?: string;
  };
  seasons?: {
    id: number;
    name: string;
    season_number: number;
    episode_count: number;
    air_date?: string;
    poster_path?: string;
    overview?: string;
  }[];
}

interface Episode {
  id: number;
  name: string;
  episode_number: number;
  season_number: number;
  air_date?: string;
  overview?: string;
  runtime?: number;
  vote_average?: number;
  still_path?: string;
}

interface SeasonDetail {
  id: number;
  name: string;
  season_number: number;
  episodes: Episode[];
  overview?: string;
  air_date?: string;
  poster_path?: string;
}

export default function TVShowDetailPage() {
  const { id } = useParams();
  const [tvShow, setTvShow] = useState<TVShowDetail | null>(null);
  const [seasons, setSeasons] = useState<SeasonDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [seasonsLoading, setSeasonsLoading] = useState(false);
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.movies.favorites);
  const isFavorite = favorites.includes(Number(id));
  const [isPrivateMode, setIsPrivateMode] = useState(false);

  useEffect(() => {
    const fetchTVShowDetails = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/tv/${id}?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US&append_to_response=credits,videos,external_ids`,
          { next: { revalidate: 3600 } },
        );

        if (!res.ok) {
          throw new Error("Failed to fetch TV show details");
        }

        const data = await res.json();
        setTvShow(data);
        setLoading(false);

        // Fetch all seasons with episode details
        if (data.seasons && data.seasons.length > 0) {
          setSeasonsLoading(true);
          const seasonPromises = data.seasons
            .filter((s: { season_number: number }) => s.season_number > 0) // Skip specials (season 0)
            .map(async (season: { season_number: number }) => {
              const seasonRes = await fetch(
                `https://api.themoviedb.org/3/tv/${id}/season/${season.season_number}?api_key=813e4d6e9a0fa4f3d4ee41fc05061863&language=en-US`,
              );
              if (!seasonRes.ok) return null;
              return await seasonRes.json();
            });
          const seasonData = await Promise.all(seasonPromises);
          setSeasons(seasonData.filter(Boolean) as SeasonDetail[]);
          setSeasonsLoading(false);
        }
      } catch (error) {
        console.error("Error fetching TV show details:", error);
        setLoading(false);
        setSeasonsLoading(false);
      }
    };

    fetchTVShowDetails();
  }, [id]);

  useEffect(() => {
    const privateMode = localStorage.getItem("privateMode") === "true";
    setIsPrivateMode(privateMode);
  }, []);

  const handleFavoriteToggle = () => {
    if (tvShow) {
      if (isFavorite) {
        dispatch(removeFromFavorites(tvShow.id));
        const storedFavorites = JSON.parse(
          localStorage.getItem("favorites") || "[]",
        );
        const updatedFavorites = storedFavorites.filter(
          (favId: number) => favId !== tvShow.id,
        );
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      } else {
        dispatch(addToFavorites(tvShow.id));
        const storedFavorites = JSON.parse(
          localStorage.getItem("favorites") || "[]",
        );
        storedFavorites.push(tvShow.id);
        localStorage.setItem("favorites", JSON.stringify(storedFavorites));
      }
    }
  };

  if (loading) {
    return <SkeletonLoader type="detail" />;
  }

  if (!tvShow) return null;

  const backdropUrl = tvShow.backdrop_path
    ? `https://image.tmdb.org/t/p/original${tvShow.backdrop_path}`
    : "/placeholder.svg";

  const posterUrl = tvShow.poster_path
    ? `https://image.tmdb.org/t/p/w500${tvShow.poster_path}`
    : "/placeholder.svg";

  const trailer = tvShow.videos?.results.find(
    (video) => video.type === "Trailer" && video.site === "YouTube",
  );

  const formatRuntime = () => {
    if (tvShow.episode_run_time && tvShow.episode_run_time.length > 0) {
      const avgRuntime = Math.floor(
        tvShow.episode_run_time.reduce((a, b) => a + b, 0) /
          tvShow.episode_run_time.length,
      );
      return `${avgRuntime}m`;
    }
    return null;
  };

  return (
    <AnimatedPage>
      <Box
        sx={{
          position: "relative",
          height: { xs: "50vh", md: "70vh" },
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        >
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            style={{ width: "100%", height: "100%", position: "relative" }}
          >
            <Image
              src={backdropUrl || "/placeholder.svg"}
              alt={tvShow.name}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background:
                "linear-gradient(0deg, #0f1821 0%, rgba(15, 24, 33, 0.7) 50%, rgba(15, 24, 33, 0.4) 100%)",
              zIndex: 1,
            }}
          />
        </Box>
      </Box>

      <Container
        maxWidth="xl"
        sx={{ mt: { xs: -20, md: -24 }, position: "relative", zIndex: 2 }}
      >
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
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
              <Image
                src={posterUrl || "/placeholder.svg"}
                alt={tvShow.name}
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: "bold",
                mb: 2,
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              {tvShow.name}{" "}
              {tvShow.first_air_date &&
                `(${new Date(tvShow.first_air_date).getFullYear()})`}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 3,
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              {tvShow.first_air_date && (
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}
                >
                  {new Date(tvShow.first_air_date).toLocaleDateString()}
                </Typography>
              )}

              {tvShow.number_of_seasons && (
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}
                >
                  {tvShow.number_of_seasons} Season
                  {tvShow.number_of_seasons !== 1 ? "s" : ""}
                </Typography>
              )}

              {tvShow.number_of_episodes && (
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}
                >
                  {tvShow.number_of_episodes} Episode
                  {tvShow.number_of_episodes !== 1 ? "s" : ""}
                </Typography>
              )}

              {formatRuntime() && (
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)", mr: 2 }}
                >
                  {formatRuntime()} per episode
                </Typography>
              )}

              <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
                <Rating
                  value={tvShow.vote_average / 2}
                  precision={0.5}
                  readOnly
                  size="small"
                  sx={{
                    color: "#1c7a4c",
                    "& .MuiRating-iconEmpty": {
                      color: "rgba(255, 255, 255, 0.3)",
                    },
                  }}
                />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  {tvShow.vote_average.toFixed(1)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
              {tvShow.genres?.map((genre) => (
                <Chip
                  key={genre.id}
                  label={genre.name}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.1)",
                    color: "#fff",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                    borderRadius: "8px",
                    fontWeight: 500,
                  }}
                />
              ))}
            </Box>

            {tvShow.tagline && (
              <Typography
                variant="subtitle1"
                sx={{
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.7)",
                  mb: 3,
                  fontSize: "1.1rem",
                }}
              >
                {tvShow.tagline}
              </Typography>
            )}

            <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
              Overview
            </Typography>
            <Typography
              variant="body1"
              sx={{ mb: 4, lineHeight: 1.7, fontSize: "1rem" }}
            >
              {tvShow.overview}
            </Typography>

            <Grid container spacing={2} sx={{ mb: 4 }}>
              {tvShow.created_by && tvShow.created_by.length > 0 && (
                <Grid item xs={12} sm={4}>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    Created By
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {tvShow.created_by.map((c) => c.name).join(", ")}
                  </Typography>
                </Grid>
              )}

              {tvShow.last_air_date && (
                <Grid item xs={12} sm={4}>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    Last Aired
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {new Date(tvShow.last_air_date).toLocaleDateString()}
                  </Typography>
                </Grid>
              )}
            </Grid>

            <Box sx={{ display: "flex", gap: 2 }}>
              {trailer && <MovieTrailer trailer={trailer} />}

              <Button
                variant="outlined"
                startIcon={isFavorite ? <Favorite /> : <Add />}
                onClick={handleFavoriteToggle}
                sx={{
                  color: isFavorite ? "#ff6b6b" : "#fff",
                  borderColor: isFavorite ? "#ff6b6b" : "#fff",
                  borderWidth: "2px",
                  "&:hover": {
                    borderColor: isFavorite ? "#ff4f4f" : "#1c7a4c",
                    bgcolor: isFavorite
                      ? "rgba(255, 107, 107, 0.1)"
                      : "rgba(28, 122, 76, 0.1)",
                    borderWidth: "2px",
                  },
                  px: 4,
                  py: 1.5,
                  borderRadius: "12px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s ease",
                }}
              >
                {isFavorite ? "Remove from List" : "Add to List"}
              </Button>
            </Box>

            <WatchProviders movieId={Number(id)} />
          </Grid>
        </Grid>

        {tvShow.credits?.cast && tvShow.credits.cast.length > 0 && (
          <CastSection cast={tvShow.credits.cast.slice(0, 12)} />
        )}

        {/* Seasons & Episodes */}
        {seasons.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
              Seasons & Episodes
            </Typography>
            {seasonsLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                  Loading seasons...
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {seasons.map((season) => (
                  <Accordion
                    key={season.id}
                    sx={{
                      bgcolor: "rgba(15, 24, 33, 0.7)",
                      color: "#fff",
                      borderRadius: "12px !important",
                      border: "1px solid rgba(255,255,255,0.1)",
                      overflow: "hidden",
                      "&:before": { display: "none" },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMore sx={{ color: "#fff" }} />}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          flexWrap: "wrap",
                        }}
                      >
                        {season.poster_path && (
                          <Box
                            sx={{
                              position: "relative",
                              width: 60,
                              height: 90,
                              borderRadius: "8px",
                              overflow: "hidden",
                              flexShrink: 0,
                            }}
                          >
                            <Image
                              src={`https://image.tmdb.org/t/p/w200${season.poster_path}`}
                              alt={season.name}
                              fill
                              style={{ objectFit: "cover" }}
                            />
                          </Box>
                        )}
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {season.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: "rgba(255,255,255,0.7)" }}
                          >
                            {season.episodes?.length || 0} Episodes
                            {season.air_date &&
                              ` • ${new Date(season.air_date).getFullYear()}`}
                          </Typography>
                        </Box>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                      >
                        {season.overview && (
                          <Typography
                            variant="body2"
                            sx={{ color: "rgba(255,255,255,0.8)", mb: 1 }}
                          >
                            {season.overview}
                          </Typography>
                        )}
                        {season.episodes?.map((episode) => (
                          <Box
                            key={episode.id}
                            sx={{
                              display: "flex",
                              gap: 2,
                              p: 2,
                              bgcolor: "rgba(255,255,255,0.05)",
                              borderRadius: "8px",
                              alignItems: "flex-start",
                            }}
                          >
                            {episode.still_path ? (
                              <Box
                                sx={{
                                  position: "relative",
                                  width: 120,
                                  height: 68,
                                  borderRadius: "6px",
                                  overflow: "hidden",
                                  flexShrink: 0,
                                }}
                              >
                                <Image
                                  src={`https://image.tmdb.org/t/p/w300${episode.still_path}`}
                                  alt={episode.name}
                                  fill
                                  style={{ objectFit: "cover" }}
                                />
                              </Box>
                            ) : (
                              <Box
                                sx={{
                                  width: 120,
                                  height: 68,
                                  borderRadius: "6px",
                                  bgcolor: "rgba(255,255,255,0.1)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                }}
                              >
                                <Typography
                                  variant="caption"
                                  sx={{ color: "rgba(255,255,255,0.5)" }}
                                >
                                  No Image
                                </Typography>
                              </Box>
                            )}
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography
                                variant="subtitle2"
                                sx={{ fontWeight: 600, mb: 0.5 }}
                              >
                                {episode.episode_number}. {episode.name}
                              </Typography>
                              {episode.air_date && (
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: "rgba(255,255,255,0.6)",
                                    display: "block",
                                    mb: 0.5,
                                  }}
                                >
                                  Aired:{" "}
                                  {new Date(
                                    episode.air_date,
                                  ).toLocaleDateString()}
                                  {episode.runtime && ` • ${episode.runtime}m`}
                                </Typography>
                              )}
                              {episode.overview && (
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: "rgba(255,255,255,0.7)",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                  }}
                                >
                                  {episode.overview}
                                </Typography>
                              )}
                            </Box>
                            {episode.vote_average &&
                              episode.vote_average > 0 && (
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                    flexShrink: 0,
                                  }}
                                >
                                  <Rating
                                    value={episode.vote_average / 2}
                                    precision={0.5}
                                    readOnly
                                    size="small"
                                    sx={{ color: "#1c7a4c" }}
                                  />
                                  <Typography
                                    variant="caption"
                                    sx={{ color: "rgba(255,255,255,0.8)" }}
                                  >
                                    {episode.vote_average.toFixed(1)}
                                  </Typography>
                                </Box>
                              )}
                          </Box>
                        ))}
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}
          </Box>
        )}

        {isPrivateMode && tvShow && (
          <StreamingSection
            movieId={Number(id)}
            imdbId={tvShow.external_ids?.imdb_id}
            title={tvShow.name}
            type="tv"
          />
        )}
      </Container>
    </AnimatedPage>
  );
}
