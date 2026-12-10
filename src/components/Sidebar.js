"use client";

import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  Box,
  ListItemIcon,
  Typography,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Person } from "@mui/icons-material";
import { useAuth } from "./auth/AuthContext";
import MapIcon from "@mui/icons-material/Map";
import DynamicFormIcon from "@mui/icons-material/DynamicForm";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import BadgeIcon from "@mui/icons-material/Badge";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import HRSmileLogo from "../assets/images (1).png";
import ReceiptIcon from "@mui/icons-material/Receipt";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SummarizeIcon from "@mui/icons-material/Summarize";

export const getSidebarRoutes = (user) => {
  const moduleMapping = {};

  const defaultRoutes = [
    { path: "/dashboard", name: "Dashboard", icon: <SummarizeIcon /> },
    { path: "/attendance", name: "Attendance", icon: <DynamicFormIcon /> },
    { path: "/job-card-list", name: "Job Cards", icon: <BadgeIcon /> },
    { path: "/visit", name: "Visit", icon: <MapIcon /> },
    { path: "/tasks", name: "Tasks", icon: <EngineeringIcon /> },
    { path: "/clients", name: "Clients", icon: <SupportAgentIcon /> },
    { path: "/employees", name: "Employees", icon: <Person /> },
    { path: "/ot-report", name: "OT Report", icon: <AccountTreeIcon /> },
    { path: "/payment", name: "Payment", icon: <ReceiptIcon /> },
  ];

  const userModules = user?.modules || [];
  const allowedRoutes = userModules
    .map((moduleId) => moduleMapping[moduleId])
    .filter(Boolean);

  return [...defaultRoutes, ...allowedRoutes];
};

function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const [expanded, setExpanded] = useState(!isTablet);

  useEffect(() => {
    setExpanded(!isTablet);
  }, [isTablet]);

  const routes = getSidebarRoutes(user);
  const mainRoutes = routes.slice(0, 2);
  const secondaryRoutes = routes.slice(2);

  const drawerWidth = expanded ? 240 : 80;

  const renderNavItems = (items) =>
    items.map((route, index) => {
      const isActive = location.pathname === route.path;
      return (
        <ListItem
          key={route.path || index}
          disablePadding
          sx={{ display: "block", mb: 0.5 }}
        >
          <Tooltip title={expanded ? "" : route.name} placement="right" arrow>
            <Box
              component={Link}
              to={route.path}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: expanded ? "flex-start" : "center",
                textDecoration: "none",
                px: expanded ? 2 : 1,
                py: 1.4,
                borderRadius: "10px",
                color: isActive ? "#344C7D" : "#666",
                backgroundColor: isActive
                  ? "rgba(246, 147, 32, 0.08)"
                  : "transparent",
                "&:hover": {
                  backgroundColor: isActive
                    ? "rgba(246, 147, 32, 0.12)"
                    : "rgba(0, 0, 0, 0.04)",
                },
                transition: "all 0.2s ease",
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: expanded ? 40 : "auto",
                  color: "inherit",
                  fontSize: "1.2rem",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {React.cloneElement(route.icon, {
                  style: {
                    fontSize: "1.4rem",
                    transition: "transform 0.2s ease",
                    transform: isActive ? "scale(1.1)" : "scale(1)",
                  },
                })}
              </ListItemIcon>

              {expanded && (
                <Typography
                  sx={{
                    ml: 1,
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.95rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {route.name}
                </Typography>
              )}
            </Box>
          </Tooltip>
        </ListItem>
      );
    });

  return (
    <Box
      sx={{
        height: "100%",
        width: drawerWidth,
        flexShrink: 0,
      }}
    >
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          height: "100%",
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            bgcolor: "#ffffff",
            boxSizing: "border-box",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
            borderRight: "1px solid rgba(0, 0, 0, 0.08)",
            transition: theme.transitions.create(["width"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            overflowX: "hidden",
            overflowY: "auto",
            position: "relative",
            height: "100%",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              transition: "opacity 0.3s ease",
              opacity: expanded ? 1 : 0.9,
            }}
          >
            <img
              src={HRSmileLogo || "/placeholder.svg"}
              alt="Logo"
              style={{
                width: expanded ? 180 : 48,
                maxWidth: "100%",
                height: "auto",
                transition: "all 0.3s ease",
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            py: 2,
            overflowX: "hidden",
            overflowY: "auto",
          }}
        >
          <List sx={{ width: "100%", px: 1.5 }}>{renderNavItems(mainRoutes)}</List>

          {secondaryRoutes.length > 0 && (
            <List sx={{ width: "100%", px: 1.5 }}>
              {renderNavItems(secondaryRoutes)}
            </List>
          )}

          <Box sx={{ flexGrow: 1 }} />

          {user && expanded && (
            <Box
              sx={{
                p: 2,
                borderTop: "1px solid rgba(0, 0, 0, 0.08)",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  bgcolor: "rgba(246, 147, 32, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#344C7D",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  flexShrink: 0,
                }}
              >
                {user.username ? user.username.charAt(0).toUpperCase() : "U"}
              </Box>

              <Box sx={{ ml: 1.5, overflow: "hidden" }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    color: "#333",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    maxWidth: 150,
                  }}
                >
                  {user.username || "User"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#666",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    maxWidth: 150,
                    display: "block",
                  }}
                >
                  {user.role || "User Role"}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Drawer>
    </Box>
  );
}

export default Sidebar;
