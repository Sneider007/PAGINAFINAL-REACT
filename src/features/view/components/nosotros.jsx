import React from "react";
import { Box, Typography } from "@mui/material";

const Nosotros = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#fafaf7",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      {/* ─── SIDEBAR IZQUIERDA ─── */}
      <Box
        sx={{
          width: { xs: "100%", md: "340px" },
          minWidth: { md: "340px" },
          background: "#ffffff",
          borderRight: { md: "1px solid #e5e4de" },
          borderBottom: { xs: "1px solid #e5e4de", md: "none" },
          px: { xs: 3, md: 4 },
          py: { xs: 5, md: 6 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 3,
          position: { md: "sticky" },
          top: 0,
          height: { md: "100vh" },
        }}
      >
        {/* Eyebrow */}
        <Typography
          sx={{
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "3.5px",
            color: "#7c3aed",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            "&::before": {
              content: '""',
              display: "inline-block",
              width: "22px",
              height: "1px",
              background: "#7c3aed",
            },
          }}
        >
          Sobre la aplicación
        </Typography>

        {/* Título */}
        <Typography
          sx={{
            fontSize: { xs: "28px", md: "38px" },
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            color: "#1a1a2e",
            lineHeight: 1.15,
          }}
        >
          Bienvenido a{" "}
          <Box component="span" sx={{ color: "#7c3aed", fontStyle: "italic" }}>
            Gastos Diarios.
          </Box>
        </Typography>

        {/* Descripción */}
        <Typography
          sx={{
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: 1.8,
            fontWeight: 400,
            maxWidth: "320px",
          }}
        >
          Una herramienta diseñada para ayudarte a gestionar tu dinero de forma
          clara, organizada y eficiente, mejorando tus hábitos financieros día a día.
        </Typography>

        {/* Divider decorativo */}
        <Box
          sx={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(90deg, #7c3aed, transparent)",
            opacity: 0.25,
            mt: 1,
          }}
        />

        {/* Stat decorativo */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          {[
            { num: "3", label: "Pilares fundamentales" },
            { num: "100%", label: "Enfocado en el usuario" },
          ].map((s) => (
            <Box key={s.label} sx={{ display: "flex", alignItems: "baseline", gap: 1.5 }}>
              <Typography
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#7c3aed",
                  lineHeight: 1,
                }}
              >
                {s.num}
              </Typography>
              <Typography sx={{ fontSize: "12px", color: "#9ca3af", letterSpacing: "0.5px" }}>
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ─── CONTENIDO PRINCIPAL ─── */}
      <Box
        sx={{
          flex: 1,
          px: { xs: 3, md: 5 },
          py: { xs: 5, md: 6 },
          display: "flex",
          flexDirection: "column",
          gap: 3,
          justifyContent: "center",
        }}
      >
        {[
          {
            tag: "01",
            title: "Nuestro propósito",
            text: "Nacimos con la idea de simplificar el control financiero personal, permitiendo a cualquier persona entender y mejorar el uso de su dinero sin necesidad de conocimientos previos en finanzas.",
          },
          {
            tag: "02",
            title: "Misión",
            text: "Ayudar a los usuarios a registrar, analizar y optimizar sus gastos diarios mediante una plataforma sencilla y accesible, que convierta los números en decisiones claras.",
          },
          {
            tag: "03",
            title: "Visión",
            text: "Convertirnos en una herramienta clave para la educación financiera, promoviendo hábitos económicos saludables y sostenibles para cada persona y familia.",
          },
        ].map((card, i) => (
          <Box
            key={card.tag}
            sx={{
              background: "#ffffff",
              border: "1px solid #e5e4de",
              borderRadius: "8px",
              px: { xs: 3, md: 4 },
              py: { xs: 3, md: 3.5 },
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 3,
              transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
              opacity: 0,
              animation: `slideIn 0.5s ease ${i * 0.12}s forwards`,
              "@keyframes slideIn": {
                from: { opacity: 0, transform: "translateX(20px)" },
                to: { opacity: 1, transform: "translateX(0)" },
              },
              "&:hover": {
                borderColor: "#7c3aed",
                transform: "translateX(6px)",
                boxShadow: "4px 0 28px rgba(124,58,237,0.09)",
              },
            }}
          >
            {/* Número */}
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "32px",
                fontWeight: 700,
                color: "#927afe",
                lineHeight: 1,
                minWidth: "40px",
                userSelect: "none",
              }}
            >
              {card.tag}
            </Typography>

            {/* Texto */}
            <Box>
              {/* Línea + título */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
                <Box
                  sx={{
                    width: "24px",
                    height: "1px",
                    background: "#7c3aed",
                    opacity: 0.6,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: "15px",
                    fontWeight: 600,
                    fontFamily: "'Playfair Display', serif",
                    color: "#1a1a2e",
                  }}
                >
                  {card.title}
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: "14px",
                  color: "#6b7280",
                  lineHeight: 1.8,
                  fontWeight: 400,
                }}
              >
                {card.text}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Nosotros;