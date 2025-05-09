"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Switch,
    FormControlLabel,
    IconButton,
    Divider,
} from "@mui/material"
import { Close, Lock, Info } from "@mui/icons-material"
import { motion } from "framer-motion"

interface SettingsModalProps {
    open: boolean
    onClose: () => void
}

const SettingsModal = ({ open, onClose }: SettingsModalProps) => {
    const [privateMode, setPrivateMode] = useState(false)

    // Load settings from localStorage on mount
    useEffect(() => {
        const savedPrivateMode = localStorage.getItem("privateMode") === "true"
        setPrivateMode(savedPrivateMode)
    }, [])

    // Save settings to localStorage when changed
    const handlePrivateModeToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = event.target.checked
        setPrivateMode(newValue)
        localStorage.setItem("privateMode", newValue.toString())
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    bgcolor: "rgba(15, 24, 33, 0.95)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "16px",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                },
            }}
        >
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h6" component="div" sx={{ fontWeight: "bold" }}>
                    Settings
                </Typography>
                <IconButton onClick={onClose} sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    <Close />
                </IconButton>
            </DialogTitle>
            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />
            <DialogContent>
                <Box sx={{ py: 2 }}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 1,
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Lock sx={{ mr: 1, color: privateMode ? "#1c7a4c" : "rgba(255, 255, 255, 0.7)" }} />
                            <Typography variant="h6" sx={{ fontWeight: "medium" }}>
                                Private Mode
                            </Typography>
                        </Box>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={privateMode}
                                    onChange={handlePrivateModeToggle}
                                    sx={{
                                        "& .MuiSwitch-switchBase.Mui-checked": {
                                            color: "#1c7a4c",
                                            "&:hover": {
                                                backgroundColor: "rgba(28, 122, 76, 0.08)",
                                            },
                                        },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                            backgroundColor: "#1c7a4c",
                                        },
                                    }}
                                />
                            }
                            label=""
                        />
                    </Box>
                    <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.7)", ml: 4 }}>
                        Enable streaming options for movies
                    </Typography>

                    <Box
                        sx={{
                            mt: 3,
                            p: 2,
                            bgcolor: "rgba(255, 255, 255, 0.05)",
                            borderRadius: "8px",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                            <Info fontSize="small" sx={{ color: "rgba(255, 255, 255, 0.7)", mt: 0.5 }} />
                            <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
                                Private mode enables streaming options from third-party sources. This is for educational purposes only.
                                Movapp does not host any content. Please respect copyright laws and support official releases.
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                        onClick={onClose}
                        variant="contained"
                        sx={{
                            bgcolor: "#1c7a4c",
                            "&:hover": {
                                bgcolor: "#156a3f",
                            },
                            px: 3,
                            py: 1,
                            borderRadius: "8px",
                            textTransform: "none",
                        }}
                    >
                        Close
                    </Button>
                </motion.div>
            </DialogActions>
        </Dialog>
    )
}

export default SettingsModal
