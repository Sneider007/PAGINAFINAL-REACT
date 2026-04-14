import * as React from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Box, Typography, Button, AppBar, Toolbar, Stack, Drawer, IconButton } from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HomeIcon from "@mui/icons-material/Home";
import BarChartIcon from "@mui/icons-material/BarChart";
import ApiIcon from "@mui/icons-material/Api";
import InfoIcon from "@mui/icons-material/Info";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { useAuth } from "../../auth/context/auth.context";

const iconStyle = {
  fontSize: 18,
};

const buttonStyle = {
  background: "transparent",
  border: "1px solid transparent",
  color: "#6b7280",
  borderRadius: "4px",
  textTransform: "none",
  transition: "0.3s",
  gap: 0.8,
  "&:hover": {
    color: "#7c3aed",
    background: "#ede9fe",
  },
  "&.active": {
    color: "#7c3aed",
    fontWeight: 500,
  },
};

const navLinks = [
  { to: "/", label: "Inicio", icon: <HomeIcon sx={iconStyle} /> },
  { to: "/habitaciones", label: "Gastos", icon: <BarChartIcon sx={iconStyle} /> },
  { to: "/nosotros", label: "Acerca de", icon: <InfoIcon sx={iconStyle} /> },
  { to: "/reservas", label: "API", icon: <ApiIcon sx={iconStyle} /> },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <>
      <AppBar position="fixed" sx={{ background: "#fafaf7", boxShadow: "none" }}>
        <Toolbar sx={{
          borderBottom: "1px solid #e5e4de",
          minHeight: { xs: "60px", md: "75px" },
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 6 },
        }}>

          {/* LOGO */}
          <Typography sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontWeight: 600,
            color: "#1a1a2e",
            fontSize: { xs: "14px", md: "16px" }
          }}>
            <AttachMoneyIcon sx={{ color: "#7c3aed", fontSize: 22 }} />
            Gastos Diarios
          </Typography>

          {/* NAV CENTRO */}
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <Stack direction="row" spacing={2}>
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  component={NavLink}
                  to={link.to}
                  sx={buttonStyle}
                >
                  {link.icon}
                  {link.label}
                </Button>
              ))}
            </Stack>
          </Box>

          {/* PERFIL / LOGIN */}
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <Button
              component={NavLink}
              to="/perfil"
              sx={{
                border: "1px solid #7c3aed",
                color: "#7c3aed",
                borderRadius: "4px",
                textTransform: "none",
                px: 2,
                "&:hover": {
                  background: "#7c3aed",
                  color: "#fff",
                }
              }}
              startIcon={<AccountCircleIcon />}
            >
              {user?.email || "Perfil"}
            </Button>
          </Box>

          {/* MENU MOBILE */}
          <IconButton
            onClick={() => setMenuOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#7c3aed",
              border: "1px solid #e5e4de",
              borderRadius: "4px",
            }}
          >
            <MenuIcon />
          </IconButton>

        </Toolbar>
      </AppBar>

      {/* DRAWER */}
      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        PaperProps={{
          sx: {
            background: "#fafaf7",
            width: "75vw",
            maxWidth: "280px",
            p: 3
          }
        }}
      >
        {/* HEADER DRAWER */}
        <Box sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}>
          <Typography sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontWeight: 600,
            color: "#1a1a2e"
          }}>
            <AttachMoneyIcon sx={{ color: "#7c3aed" }} />
            Gastos Diarios
          </Typography>

          <IconButton onClick={() => setMenuOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* LINKS */}
        <Stack spacing={1.5}>
          {navLinks.map((link) => (
            <Button
              key={link.to}
              component={NavLink}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              sx={{
                justifyContent: "flex-start",
                color: "#6b7280",
                "&:hover": {
                  color: "#7c3aed",
                  background: "#ede9fe"
                }
              }}
              startIcon={link.icon}
            >
              {link.label}
            </Button>
          ))}

          <Button
            component={NavLink}
            to="/perfil"
            sx={{
              mt: 2,
              border: "1px solid #7c3aed",
              color: "#7c3aed",
              "&:hover": {
                background: "#7c3aed",
                color: "#fff"
              }
            }}
            startIcon={<AccountCircleIcon />}
          >
            {user?.email || "Perfil"}
          </Button>
        </Stack>
      </Drawer>
    </>
  );
};