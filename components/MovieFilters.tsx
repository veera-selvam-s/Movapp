"use client"

import { FormControl, InputLabel, Select, MenuItem, type SelectChangeEvent } from "@mui/material"
import { motion } from "framer-motion"

interface MovieFiltersProps {
  currentSort: string
  onSortChange: (sortBy: string) => void
}

const MovieFilters = ({ currentSort, onSortChange }: MovieFiltersProps) => {
  const handleSortChange = (event: SelectChangeEvent) => {
    onSortChange(event.target.value)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <FormControl sx={{ minWidth: 220 }} size="small">
        <InputLabel id="sort-select-label" sx={{ color: "rgba(255,255,255,0.7)" }}>
          Sort By
        </InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          value={currentSort}
          label="Sort By"
          onChange={handleSortChange}
          sx={{
            bgcolor: "rgba(255,255,255,0.05)",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255,255,255,0.1)",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255,255,255,0.3)",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1c7a4c",
            },
            borderRadius: "10px",
            color: "#fff",
          }}
          MenuProps={{
            PaperProps: {
              sx: {
                bgcolor: "rgba(15, 24, 33, 0.95)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                "& .MuiMenuItem-root": {
                  color: "#fff",
                  "&:hover": {
                    bgcolor: "rgba(28, 122, 76, 0.2)",
                  },
                  "&.Mui-selected": {
                    bgcolor: "rgba(28, 122, 76, 0.3)",
                    "&:hover": {
                      bgcolor: "rgba(28, 122, 76, 0.4)",
                    },
                  },
                },
              },
            },
          }}
        >
          <MenuItem value="popularity.desc">Popularity (Desc)</MenuItem>
          <MenuItem value="popularity.asc">Popularity (Asc)</MenuItem>
          <MenuItem value="vote_average.desc">Rating (Desc)</MenuItem>
          <MenuItem value="vote_average.asc">Rating (Asc)</MenuItem>
          <MenuItem value="release_date.desc">Release Date (Desc)</MenuItem>
          <MenuItem value="release_date.asc">Release Date (Asc)</MenuItem>
        </Select>
      </FormControl>
    </motion.div>
  )
}

export default MovieFilters
