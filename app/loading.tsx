import { Box, CircularProgress } from "@mui/material"

export default function Loading() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "#0f1821",
      }}
    >
      <CircularProgress sx={{ color: "#1c7a4c" }} />
    </Box>
  )
}
