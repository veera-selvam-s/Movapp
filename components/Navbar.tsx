"use client"

import { useState, useEffect } from "react"
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    IconButton,
    useMediaQuery,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Container,
    useTheme,
} from "@mui/material"
import { Menu as MenuIcon } from "@mui/icons-material"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import Image from "next/image"
import GenreMenu from "./GenreMenu"
import SearchBar from "./SearchBar"
import SettingsModal from "./SettingsModal"

interface NavLinkProps {
    href: string
    text: string
    pathname: string
}

const NavLink = ({ href, text, pathname }: NavLinkProps) => {
    const isActive = pathname === href

    return (
        <Link href={href} style={{ textDecoration: "none" }}>
            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Typography
                    component="span"
                    sx={{
                        color: isActive ? "#1c7a4c" : "#fff",
                        "&:hover": { color: "#1c7a4c" },
                        fontWeight: isActive ? 600 : 500,
                        position: "relative",
                        padding: "0.5rem 0",
                    }}
                >
                    {text}
                    {isActive && (
                        <motion.div
                            layoutId="navbar-underline"
                            style={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: "2px",
                                backgroundColor: "#1c7a4c",
                                borderRadius: "1px",
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    )}
                </Typography>
            </motion.div>
        </Link>
    )
}

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [settingsModalOpen, setSettingsModalOpen] = useState(false)
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))
    const pathname = usePathname()

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen)
    }

    const handleLogoDoubleClick = () => {
        setSettingsModalOpen(true)
    }

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [scrolled])

    const menuItems = [
        { text: "Home", path: "/" },
        { text: "Movies", path: "/movies" },
        { text: "TV Shows", path: "/tv-shows" },
        { text: "My List", path: "/my-list" },
    ]

    const drawer = (
        <Box sx={{ textAlign: "center" }}>
            <Typography variant="h6" sx={{ my: 2, color: "#1c7a4c", fontWeight: "bold" }}>
                Movapp
            </Typography>
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding onClick={handleDrawerToggle}>
                        <Link href={item.path} style={{ textDecoration: "none", width: "100%" }}>
                            <ListItemText
                                primary={item.text}
                                sx={{
                                    textAlign: "center",
                                    color: pathname === item.path ? "#1c7a4c" : "#fff",
                                    "&:hover": { color: "#1c7a4c" },
                                    py: 1,
                                }}
                            />
                        </Link>
                    </ListItem>
                ))}
                <ListItem disablePadding sx={{ justifyContent: "center", py: 1 }}>
                    <GenreMenu />
                </ListItem>
            </List>
        </Box>
    )

    return (
        <motion.div initial={{ y: -100 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 100, damping: 20 }}>
            <AppBar
                position="sticky"
                sx={{
                    bgcolor: scrolled ? "rgba(15, 24, 33, 0.95)" : "transparent",
                    boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
                    borderBottom: scrolled ? "none" : "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: scrolled ? "blur(10px)" : "none",
                    transition: "all 0.3s ease",
                }}
            >
                <Container maxWidth="xl">
                    <Toolbar
                        disableGutters
                        sx={{
                            height: scrolled ? "70px" : "80px",
                            transition: "height 0.3s ease",
                        }}
                    >
                        {isMobile && (
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={handleDrawerToggle}
                                sx={{ mr: 2 }}
                            >
                                <MenuIcon />
                            </IconButton>
                        )}

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ flexGrow: 1, display: "flex" }}
                        >
                            <Typography
                                variant="h6"
                                noWrap
                                component="div"
                                sx={{
                                    display: "flex",
                                    color: "#1c7a4c",
                                    fontWeight: "bold",
                                    fontSize: { xs: "1.2rem", md: "1.5rem" },
                                    letterSpacing: "0.5px",
                                }}
                            >
                                <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
                                    <div className={"flex gap-2 items-center"} onDoubleClick={handleLogoDoubleClick}>
                                        <Image src={"/icon.svg"} alt={"logo"} width={50} height={50} style={{ objectFit: "cover" }} />
                                        <div>Movapp</div>
                                    </div>
                                </Link>
                            </Typography>
                        </motion.div>

                        {!isMobile && (
                            <Box sx={{ display: "flex", gap: 4, mr: 4 }}>
                                {menuItems.map((item) => (
                                    <NavLink key={item.text} href={item.path} text={item.text} pathname={pathname} />
                                ))}
                                <GenreMenu />
                            </Box>
                        )}

                        <SearchBar />
                    </Toolbar>
                </Container>

                <AnimatePresence>
                    <Drawer
                        variant="temporary"
                        open={mobileOpen}
                        onClose={handleDrawerToggle}
                        ModalProps={{
                            keepMounted: true, // Better open performance on mobile.
                        }}
                        sx={{
                            display: { xs: "block", md: "none" },
                            "& .MuiDrawer-paper": {
                                boxSizing: "border-box",
                                width: 240,
                                bgcolor: "#0f1821",
                                color: "#fff",
                                borderRight: "1px solid rgba(255,255,255,0.1)",
                            },
                        }}
                    >
                        {drawer}
                    </Drawer>
                </AnimatePresence>
            </AppBar>
            <SettingsModal open={settingsModalOpen} onClose={() => setSettingsModalOpen(false)} />
        </motion.div>
    )
}

export default Navbar
