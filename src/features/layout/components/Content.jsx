import * as React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export const Content = () => {
  return (
    <Box sx={{
      width: "100%",
      minHeight: "100vh",
      background: "#fafaf7",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}>

      {/* HERO + CARDS — fila horizontal */}
      <Box sx={{
        width: "100%",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        minHeight: { xs: "auto", md: "85vh" },
      }}>

        {/* HERO — izquierda */}
        <Box sx={{
          flex: { xs: "none", md: "1 1 55%" },
          backgroundImage: "url(/img/baner.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          alignItems: "center",
          px: { xs: 3, sm: 5, md: 7 },
          py: { xs: 6, md: 0 },
          minHeight: { xs: "50vh", md: "unset" },
        }}>

          {/* OVERLAY crema */}
          <Box sx={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%", height: "100%",
            background: "linear-gradient(135deg, rgba(250,250,247,0.92) 0%, rgba(237,233,254,0.80) 100%)",
          }} />

          {/* Línea lateral derecha */}
          <Box sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: "10%",
            right: 0,
            width: "2px",
            height: "80%",
            background: "linear-gradient(180deg, transparent, #7c3aed, transparent)",
            zIndex: 3,
          }} />

          {/* TEXTO */}
          <Box sx={{ position: "relative", zIndex: 2, maxWidth: "520px" }}>

            <Typography sx={{
              fontSize: { xs: "10px", md: "11px" },
              textTransform: "uppercase",
              letterSpacing: "3.5px",
              color: "#7c3aed",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              mb: 2.5,
              "&::before": {
                content: '""',
                display: "inline-block",
                width: "28px",
                height: "1px",
                background: "#7c3aed"
              }
            }}>
              Sistema de gastos diarios
            </Typography>

            <Typography sx={{
              fontSize: { xs: "28px", sm: "38px", md: "52px" },
              fontWeight: 700,
              fontFamily: "'Playfair Display', serif",
              color: "#1a1a2e",
              lineHeight: 1.15,
              mb: 2.5,
            }}>
              Controla tus{" "}
              <Box component="span" sx={{ color: "#7c3aed", fontStyle: "italic" }}>
                gastos diarios.
              </Box>
            </Typography>

            <Typography sx={{
              fontSize: { xs: "13px", sm: "14px", md: "15px" },
              color: "#6b7280",
              maxWidth: "420px",
              lineHeight: 1.75,
              fontWeight: 400,
              mb: 4,
            }}>
              Registra, analiza y mejora tu control financiero con una herramienta simple y eficiente.
            </Typography>

            {/* Botón sutil */}
            <Box sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              px: 3,
              py: 1.5,
              border: "1px solid #7c3aed",
              borderRadius: "4px",
              cursor: "pointer",
              transition: "0.2s",
              "&:hover": {
                background: "#7c3aed",
                "& .btn-text": { color: "#ffffff" },
                "& .btn-arrow": { color: "#ffffff" },
              }
            }}>
              <Typography className="btn-text" sx={{
                fontSize: "13px",
                color: "#7c3aed",
                fontWeight: 500,
                letterSpacing: "0.5px",
                transition: "0.2s",
              }}>
                Empezar ahora
              </Typography>
              <Typography className="btn-arrow" sx={{
                color: "#7c3aed",
                fontSize: "16px",
                lineHeight: 1,
                transition: "0.2s",
              }}>
                →
              </Typography>
            </Box>

          </Box>
        </Box>

        {/* CARDS — derecha, apiladas verticalmente */}
        <Box sx={{
          flex: { xs: "none", md: "1 1 45%" },
          background: "#fdf4f0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: { xs: 2, md: 2.5 },
          px: { xs: 3, sm: 4, md: 5 },
          py: { xs: 4, md: 5 },
        }}>

          {[
            {
              img: "/img/registro_gastos.png",
              title: "Registro de gastos",
              text: "Lleva un control detallado de cada gasto que realizas en tu día a día.",
            },
            {
              img: "/img/control.png",
              title: "Control financiero",
              text: "Visualiza en qué gastas tu dinero y organiza mejor tus finanzas.",
            },
            {
              img: "/img/inteligente.png",
              title: "Análisis inteligente",
              text: "Identifica patrones de consumo y toma mejores decisiones económicas.",
            },
          ].map((card, i) => (
            <Card key={i} sx={CardStyle}>
              <CardContent sx={{ p: 0 }}>
                <Box sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 0,
                }}>
                  {/* Imagen pequeña lateral */}
                  <Box sx={{
                    width: { xs: "120px", md: "150px" },
                    minHeight: { xs: "120px", md: "150px" },
                    flexShrink: 0,
                    overflow: "hidden",
                  }}>
                    <img src={card.img} style={imgStyle} />
                  </Box>

                  {/* Texto */}
                  <Box sx={{ px: { xs: 2, md: 2.5 }, py: 2 }}>
                    <Box sx={dividerStyle} />
                    <Typography sx={titleStyle}>{card.title}</Typography>
                    <Typography sx={textStyle}>{card.text}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}

        </Box>
      </Box>

    </Box>
  );
};

const CardStyle = {
  width: "100%",
  borderRadius: "6px",
  overflow: "hidden",
  background: "#ffffff",
  border: "1px solid #e5e4de",
  boxShadow: "none",
  transition: "0.3s",
  "&:hover": {
    transform: "translateX(6px)",
    borderColor: "#7c3aed",
    boxShadow: "4px 0 24px rgba(124,58,237,0.10)",
  },
};

const dividerStyle = {
  width: "28px",
  height: "1px",
  background: "#7c3aed",
  mb: 1,
  opacity: 0.7,
};

const titleStyle = {
  fontSize: { xs: "14px", md: "15px" },
  fontWeight: 600,
  fontFamily: "'Playfair Display', serif",
  color: "#1a1a2e",
  mb: 0.5,
};

const textStyle = {
  fontSize: { xs: "12px", md: "13px" },
  color: "#6b7280",
  lineHeight: 1.7,
  fontWeight: 400,
};

const imgStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};