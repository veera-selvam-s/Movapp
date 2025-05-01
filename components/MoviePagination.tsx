"use client"

import type React from "react"
import { Pagination } from "@mui/material"
import { motion } from "framer-motion"

interface MoviePaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const MoviePagination = ({ currentPage, totalPages, onPageChange }: MoviePaginationProps) => {
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    onPageChange(value)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        size="large"
        sx={{
          "& .MuiPaginationItem-root": {
            color: "#fff",
            fontSize: "1rem",
            transition: "all 0.2s ease",
          },
          "& .Mui-selected": {
            bgcolor: "rgba(28, 122, 76, 0.8) !important",
            fontWeight: "bold",
          },
          "& .MuiPaginationItem-page:hover": {
            bgcolor: "rgba(255, 255, 255, 0.1)",
          },
        }}
      />
    </motion.div>
  )
}

export default MoviePagination
