"use client";

import React from "react";
import { Box, Container, useMediaQuery, useTheme } from "@mui/material";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function ResponsiveLayout({ children, maxWidth = false, disablePadding = false }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const sidebarWidth = isMobile ? 0 : isTablet ? 80 : 240;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <Navbar />

      <Box sx={{ display: "flex", flexGrow: 1, overflow: "hidden", minWidth: 0 }}>
        {!isMobile && (
          <Box
            sx={{
              width: sidebarWidth,
              flexShrink: 0,
              height: "100%",
              transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
            }}
          >
            <Sidebar />
          </Box>
        )}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minWidth: 0,
            height: "100%",
            overflow: "auto",
            bgcolor: "#f5f7fa",
          }}
        >
          <Container
            maxWidth={maxWidth}
            sx={{
              py: disablePadding ? 0 : { xs: 1.5, sm: 2, md: 2.5 },
              px: disablePadding ? 0 : { xs: 1.5, sm: 2, md: 3 },
              minHeight: "100%",
            }}
          >
            {children}
          </Container>
        </Box>
      </Box>
    </Box>
  );
}

export default ResponsiveLayout;
