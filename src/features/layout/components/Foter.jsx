import * as React from 'react'
import { Box, Typography, Stack } from "@mui/material"
import { NavLink } from 'react-router-dom'

import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

export const Foter = () => {
  return (
    <Box sx={{
      background: "#fafaf7",
      borderTop: "1px solid #e5e4de",
      width: "100%",
      px: { xs: 3, sm: 6, md: 10 },
      py: { xs: 3, sm: 4 },
      mt: 0
    }}>

      {/* FRANJA HORIZONTAL PRINCIPAL */}
      <Box sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: { xs: 3, md: 0 },
      }}>

        {/* LOGO */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AttachMoneyIcon sx={{ fontSize: 18, color: "#7c3aed" }} />
          <Typography sx={{
            color: "#1a1a2e",
            fontWeight: 500,
            fontSize: "15px",
            letterSpacing: "0.5px",
          }}>
            Gastos Diarios
          </Typography>
        </Box>

        {/* LINKS NAVEGACIÓN — centro */}
        <Box sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: { xs: 2, md: 4 },
          alignItems: "center",
        }}>
          {[
            { to: "/",         label: "Inicio" },
            { to: "/gastos",   label: "Gastos" },
            { to: "/nosotros", label: "Acerca de" },
            { to: "/reservas", label: "API" },
            { to: "/perfil",   label: "Perfil" },
          ].map((link) => (
            <Typography
              key={link.to}
              component={NavLink}
              to={link.to}
              sx={{
                fontSize: "13px",
                color: "#6b7280",
                fontWeight: 400,
                textDecoration: "none",
                transition: "color 0.2s",
                "&:hover": { color: "#7c3aed" },
                "&.active": { color: "#7c3aed" }
              }}
            >
              {link.label}
            </Typography>
          ))}
        </Box>

        {/* REDES SOCIALES — derecha */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <FacebookIcon sx={IconStyle} />
          <InstagramIcon sx={IconStyle} />
          <TwitterIcon sx={IconStyle} />
        </Box>

      </Box>

      {/* LÍNEA DIVISORA */}
      <Box sx={{
        width: "100%",
        height: "1px",
        background: "#e5e4de",
        my: 2.5,
      }} />

      {/* COPYRIGHT */}
      <Box sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 1
      }}>
        <Typography sx={{
          color: "#9ca3af",
          fontSize: "12px",
          fontWeight: 400,
          letterSpacing: "0.3px",
        }}>
          © 2026 Gastos Diarios. Creado y protegido por Didier Londoño.
        </Typography>

        <Typography sx={{
          fontSize: "12px",
          color: "#7c3aed",
          opacity: 0.5,
          fontWeight: 400,
        }}>
          Medellin - Colombia
        </Typography>
      </Box>

    </Box>
  )
}

const IconStyle = {
  color: "#c4b5fd",
  fontSize: 20,
  cursor: "pointer",
  transition: "color 0.2s, transform 0.2s",
  "&:hover": {
    color: "#7c3aed",
    transform: "scale(1.15)"
  }
}