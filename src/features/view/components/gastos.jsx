import React, { useEffect, useRef } from "react";
import { Box, Typography, Card, CardContent, Button } from "@mui/material";

const cards = [
  {
    titulo: "Registro de gastos",
    texto:
      "Registra cada gasto de forma rápida y sencilla. Lleva un seguimiento detallado de tu dinero en tiempo real y evita perder el control de tus finanzas diarias.",
    numero: "01",
  },
  {
    titulo: "Control financiero",
    texto:
      "Organiza tus ingresos y egresos en un solo lugar. Visualiza cómo se distribuye tu dinero y toma decisiones más inteligentes para mejorar tu estabilidad económica.",
    numero: "02",
  },
  {
    titulo: "Análisis de consumo",
    texto:
      "Identifica patrones en tus hábitos de gasto mediante reportes claros. Detecta excesos, optimiza tu presupuesto y mejora tu capacidad de ahorro a largo plazo.",
    numero: "03",
  },
];

const planes = [
  {
    titulo: "Plan Básico",
    precio: "$7.900",
    beneficios: [
      "Registro ilimitado de gastos",
      "Control mensual simple",
      "Visualización básica",
      "Historial de movimientos",
      "Acceso multiplataforma",
    ],
    numero: "04",
  },
  {
    titulo: "Plan Premium",
    precio: "$17.900",
    beneficios: [
      "Todo lo del plan básico",
      "Reportes avanzados",
      "Gráficas detalladas",
      "Exportación de datos",
      "Alertas inteligentes",
      "Gestión de categorías",
      "Sincronización en la nube",
    ],
    numero: "05",
  },
  {
    titulo: "Plan Empresarial",
    precio: "$29.900",
    beneficios: [
      "Todo lo del plan premium",
      "Múltiples usuarios",
      "Control por áreas",
      "Análisis predictivo",
      "Integraciones externas",
      "Soporte prioritario",
      "Panel administrativo",
      "Seguridad avanzada",
    ],
    numero: "06",
  },
];

const About = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.15 },
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#fafaf7",
        color: "#1a1a2e",
        px: { xs: 3, md: 8 },
        py: { xs: 6, md: 10 },
      }}
    >
      {/* ENCABEZADO FUNCIONALIDADES */}
      <Box
        sx={{
          mb: 8,
          animation: "fadeSlideUp 0.7s ease forwards",
          "@keyframes fadeSlideUp": {
            from: { opacity: 0, transform: "translateY(30px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <Typography
          sx={{
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "3.5px",
            color: "#7c3aed",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            mb: 2,
            "&::before": {
              content: '""',
              display: "inline-block",
              width: "28px",
              height: "1px",
              background: "#7c3aed",
            },
          }}
        >
          Funcionalidades del sistema
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "28px", md: "44px" },
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            lineHeight: 1.15,
            mb: 2,
            maxWidth: "600px",
          }}
        >
          Gestiona tus{" "}
          <Box component="span" sx={{ color: "#7c3aed", fontStyle: "italic" }}>
            gastos diarios
          </Box>
        </Typography>
      </Box>

      {/* GRID FUNCIONALIDADES */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
          gap: 4,
          mb: 12,
        }}
      >
        {cards.map((card, i) => (
          <Card
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
            sx={{
              background: "#ffffff",
              border: "1px solid #e5e4de",
              borderRadius: "6px",
              opacity: 0,
              transform: "translateY(40px)",
              transition: `0.5s`,
              "&:hover": {
                borderColor: "#7c3aed",
                transform: "translateY(-6px)",
                boxShadow: "0 20px 48px rgba(124,58,237,0.10)",
              },
            }}
          >
            <CardContent sx={{ p: "28px 24px" }}>
              <Typography sx={{ fontSize: "11px", color: "#7c3aed", mb: 2 }}>
                {card.numero}
              </Typography>
              <Typography sx={{ fontSize: "18px", fontWeight: 600, mb: 1.5 }}>
                {card.titulo}
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "#6b7280" }}>
                {card.texto}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* ENCABEZADO PLANES */}
      <Box sx={{ mb: 8 }}>
        <Typography
          sx={{
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "3.5px",
            color: "#7c3aed",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            mb: 2,
            "&::before": {
              content: '""',
              width: "28px",
              height: "1px",
              background: "#7c3aed",
            },
          }}
        >
          Nuestros Planes
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "28px", md: "44px" },
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Elige tu{" "}
          <Box component="span" sx={{ color: "#7c3aed", fontStyle: "italic" }}>
            suscripción
          </Box>
        </Typography>
      </Box>

      {/* PLANES */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
          gap: 4,
        }}
      >
        {planes.map((plan, i) => (
          <Card
            key={i}
            ref={(el) => (cardRefs.current[i + 3] = el)}
            sx={{
              background: "#ffffff",
              border: "1px solid #e5e4de",
              borderRadius: "6px",
              opacity: 0,
              transform: "translateY(40px)",
              transition: "0.5s",
              "&:hover": {
                borderColor: "#7c3aed",
                transform: "translateY(-6px)",
              },
            }}
          >
            <CardContent sx={{ p: "32px 24px", textAlign: "center" }}>
              <Typography sx={{ fontSize: "18px", fontWeight: 700, mb: 1 }}>
                {plan.titulo}
              </Typography>

              <Typography
                sx={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#7c3aed",
                  mb: 2,
                }}
              >
                {plan.precio}{" "}
                <Box component="span" sx={{ fontSize: "14px", color: "#6b7280" }}>
                  /mes
                </Box>
              </Typography>

              {/* BENEFICIOS */}
              <Box sx={{ textAlign: "left", mb: 4 }}>
                {plan.beneficios.map((b, i) => (
                  <Typography
                    key={i}
                    sx={{
                      fontSize: "13px",
                      color: "#6b7280",
                      mb: 1,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    ✔ {b}
                  </Typography>
                ))}
              </Box>

              <Button
                variant="outlined"
                fullWidth
                sx={{
                  color: "#7c3aed",
                  borderColor: "#7c3aed",
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": {
                    background: "#7c3aed",
                    color: "#ffffff",
                  },
                }}
              >
                Seleccionar Plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default About;