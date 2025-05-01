"use client"

import { useState } from "react"
import { Button, Dialog, DialogContent, IconButton, Box } from "@mui/material"
import { PlayArrow, Close } from "@mui/icons-material"
import { motion } from "framer-motion"

interface MovieTrailerProps {
  trailer: {
    key: string
    name: string
  }
}

const MovieTrailer = ({ trailer }: MovieTrailerProps) => {
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant="contained"
          startIcon={<PlayArrow />}
          onClick={handleOpen}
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
          Watch Trailer
        </Button>
      </motion.div>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          style: {
            backgroundColor: "transparent",
            boxShadow: "none",
            overflow: "hidden",
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: "relative", overflow: "hidden", bgcolor: "transparent" }}>
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              bgcolor: "rgba(0,0,0,0.5)",
              color: "#fff",
              zIndex: 10,
              "&:hover": {
                bgcolor: "rgba(0,0,0,0.7)",
              },
            }}
          >
            <Close />
          </IconButton>
          <Box sx={{ position: "relative", paddingTop: "56.25%", width: "100%" }}>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={trailer.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default MovieTrailer
