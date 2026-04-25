"use client";
import type React from "react";
import { Box } from "@mui/material";
import { Inter } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import EmotionRegistry from "@/components/EmotionRegistry";
import CssBaseline from "@mui/material/CssBaseline";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#1c7a4c",
    },
    background: {
      default: "#0f1821",
      paper: "#0f1821",
    },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "8px",
        },
      },
    },
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            <EmotionRegistry>
              <CssBaseline />
              <Box
                sx={{ bgcolor: "#0f1821", minHeight: "100vh", color: "#fff" }}
              >
                <Navbar />
                {children}
              </Box>
            </EmotionRegistry>
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  );
}
