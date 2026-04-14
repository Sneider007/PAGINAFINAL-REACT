import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AccessDenied = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        background: "#fafaf7",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        px: 2,
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "85%", md: "600px" },
          background: "#ffffff",
          border: "1px solid #e5e4de",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 4,
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        <Typography sx={{ fontSize: "24px", fontWeight: 700, mb: 2 }}>
          Acceso Denegado
        </Typography>
        <Typography sx={{ fontSize: "16px", textAlign: "center", mb: 3 }}>
          Debes llenar los datos de inicio de sesión primero para acceder al dashboard.
        </Typography>
        <Button
          sx={{
            background: "#7c3aed",
            color: "#fff",
            px: 3,
            py: 1,
            borderRadius: "6px",
            '&:hover': {
              background: "#6d28d9",
            },
          }}
          onClick={() => navigate("/perfil")}
        >
          Ir al Inicio de Sesión
        </Button>
      </Box>
    </Box>
  );
};

export default AccessDenied;