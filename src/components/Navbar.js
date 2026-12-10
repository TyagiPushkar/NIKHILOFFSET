"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "./auth/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Tooltip,
  InputBase,
  alpha,
  Divider,
  useMediaQuery,
  useTheme,
  Paper,
} from "@mui/material";
import {
  Notifications,
  Menu as MenuIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import HRSmileLogo from "../assets/images (1).png";
import { getSidebarRoutes } from "./Sidebar";

function Navbar({ onMenuToggle }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [greeting, setGreeting] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const unreadCount = 0;

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning");
    } else if (hour < 18) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname]);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleProfile = () => {
    setAnchorEl(null);
    navigate("/profile");
  };
  const handleLogout = () => {
    setAnchorEl(null);
    logout();
    navigate("/login");
  };

  const handleDrawerToggle = () => {
    if (isMobile) {
      setMobileDrawerOpen((prev) => !prev);
    } else if (onMenuToggle) {
      onMenuToggle();
    }
  };

  const handleNotificationClick = () => {
    navigate("/notification");
  };

  const sidebarRoutes = getSidebarRoutes(user);
  const currentRoute = sidebarRoutes.find((r) => location.pathname.startsWith(r.path));
  const pageTitle = currentRoute ? currentRoute.name : "Workspace";

  const mobileDrawerContent = (
    <Box
      sx={{
        width: 270,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#ffffff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 2,
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <img
            src={HRSmileLogo || "/placeholder.svg"}
            alt="Logo"
            style={{ width: 130, height: "auto" }}
          />
        </Box>
        <IconButton onClick={() => setMobileDrawerOpen(false)} sx={{ color: "#666" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ flexGrow: 1, px: 1.5, py: 1.5, overflowY: "auto" }}>
        {sidebarRoutes.map((route, index) => {
          const isActive = location.pathname === route.path;
          return (
            <ListItem
              key={route.path || index}
              button
              component={Link}
              to={route.path}
              onClick={() => setMobileDrawerOpen(false)}
              sx={{
                borderRadius: "10px",
                mb: 0.5,
                color: isActive ? "#344C7D" : "#666",
                backgroundColor: isActive
                  ? "rgba(246, 147, 32, 0.08)"
                  : "transparent",
                "&:hover": {
                  backgroundColor: isActive
                    ? "rgba(246, 147, 32, 0.12)"
                    : "rgba(0, 0, 0, 0.04)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                {route.icon}
              </ListItemIcon>
              <ListItemText
                primary={route.name}
                primaryTypographyProps={{
                  fontWeight: isActive ? 600 : 500,
                  fontSize: "0.95rem",
                }}
              />
            </ListItem>
          );
        })}
      </List>

      {user && (
        <Box
          sx={{
            p: 2,
            borderTop: "1px solid rgba(0, 0, 0, 0.08)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Avatar
            src={user.image}
            sx={{
              width: 38,
              height: 38,
              bgcolor: user.image ? "transparent" : "rgba(246, 147, 32, 0.2)",
              color: "#344C7D",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            {!user.image &&
              (user.username ? user.username.charAt(0).toUpperCase() : "U")}
          </Avatar>
          <Box sx={{ ml: 1.5, overflow: "hidden" }}>
            <Typography
              variant="subtitle2"
              noWrap
              sx={{ fontWeight: 600, color: "#333" }}
            >
              {user.username || "User"}
            </Typography>
            <Typography variant="caption" noWrap sx={{ color: "#666", display: "block" }}>
              {user.role || "User Role"}
            </Typography>
          </Box>
        </Box>
      )}
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          backdropFilter: "blur(20px)",
          width: "100%",
          zIndex: (t) => t.zIndex.drawer + 1,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            px: { xs: 1.5, sm: 2.5 },
            minHeight: { xs: 56, sm: 64 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              minWidth: 0,
              flex: 1,
              mr: 1,
            }}
          >
            {isMobile && (
              <IconButton
                onClick={handleDrawerToggle}
                edge="start"
                aria-label="Open navigation menu"
                sx={{
                  mr: 1,
                  color: "#344C7D",
                  "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}

            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                noWrap
                sx={{
                  color: "#0F172A",
                  fontWeight: 600,
                  fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.12rem" },
                  lineHeight: 1.2,
                }}
              >
                {pageTitle}
              </Typography>
              <Typography
                variant="caption"
                noWrap
                sx={{
                  color: "#64748B",
                  display: { xs: "none", sm: "block" },
                  fontSize: "0.75rem",
                }}
              >
                {greeting}, {user ? user.username : "Guest"} • {user?.role || "Member"}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1 } }}>
            {!isMobile && (
              <Paper
                component="form"
                onSubmit={(e) => e.preventDefault()}
                elevation={0}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: { sm: 170, md: 220 },
                  borderRadius: "20px",
                  px: 2,
                  py: 0.4,
                  mr: 1,
                  border: "1px solid",
                  borderColor: searchFocused ? "#344C7D" : "rgba(0, 0, 0, 0.08)",
                  backgroundColor: searchFocused
                    ? alpha("#344C7D", 0.04)
                    : "rgba(0, 0, 0, 0.02)",
                  transition: "all 0.2s ease",
                }}
              >
                <SearchIcon
                  sx={{ color: searchFocused ? "#344C7D" : "#999", mr: 1, fontSize: "1.1rem" }}
                />
                <InputBase
                  placeholder="Search..."
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  sx={{
                    flex: 1,
                    fontSize: "0.88rem",
                    "& .MuiInputBase-input": {
                      padding: "4px 0",
                    },
                  }}
                />
              </Paper>
            )}

            <Tooltip title="Notifications">
              <IconButton
                onClick={handleNotificationClick}
                sx={{
                  color: "#666",
                  "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
                }}
              >
                <Badge badgeContent={unreadCount} color="primary">
                  <Notifications />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Account settings">
              <IconButton
                onClick={handleMenu}
                sx={{
                  color: "#666",
                  "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
                }}
              >
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "rgba(246, 147, 32, 0.2)",
                    color: "#344C7D",
                    fontWeight: "bold",
                    fontSize: "0.9rem",
                  }}
                >
                  {user && user.username ? user.username.charAt(0).toUpperCase() : "U"}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Account Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleProfile}>
          <ListItemIcon>
            <PersonIcon fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Mobile Navigation Drawer */}
      <Drawer
        variant="temporary"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 270,
          },
        }}
      >
        {mobileDrawerContent}
      </Drawer>
    </>
  );
}

export default Navbar;
