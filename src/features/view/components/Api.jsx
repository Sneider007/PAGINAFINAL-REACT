import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
} from "@mui/material";

const statusColor = (status) => {
  if (status === "Alive") return "#7c3aed";
  if (status === "Dead") return "#ef4444";
  return "#9ca3af";
};

const statusBg = (status) => {
  if (status === "Alive") return "#ede9fe";
  if (status === "Dead") return "#fee2e2";
  return "#f3f4f6";
};

const statusLabel = (status) => {
  if (status === "Alive") return "Vivo";
  if (status === "Dead") return "Muerto";
  return "Desconocido";
};

const Api = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  useEffect(() => {
    setLoading(true);
    setData([]);
    fetch(`https://rickandmortyapi.com/api/character?page=${pagina}`)
      .then((res) => res.json())
      .then((json) => {
        setData(json.results);
        setTotalPaginas(json.info.pages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [pagina]);

  const filteredData = data.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.species.toLowerCase().includes(search.toLowerCase()) ||
      item.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "row", minHeight: "100vh", background: "#fafaf7" }}>

      {/* ─── SIDEBAR ─── */}
      <Box
        sx={{
          width: "280px",
          minWidth: "280px",
          background: "#ffffff",
          borderRight: "1px solid #e5e4de",
          display: "flex",
          flexDirection: "column",
          px: 3,
          py: 4.5,
          gap: 3.5,
          position: "sticky",
          top: 0,
          height: "100vh",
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
          Explorador
        </Typography>

        {/* Título */}
        <Typography
          sx={{
            fontSize: "22px",
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            color: "#1a1a2e",
            lineHeight: 1.2,
          }}
        >
          Rick &amp;{" "}
          <Box component="span" sx={{ color: "#7c3aed", fontStyle: "italic" }}>
            Morty
          </Box>
        </Typography>

        {/* Buscador */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <Typography
            sx={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#9ca3af",
            }}
          >
            Buscar personaje
          </Typography>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Nombre, especie, estado…"
            fullWidth
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              background: "#fafaf7",
              borderRadius: "4px",
              "& .MuiOutlinedInput-root": {
                fontSize: "13px",
                color: "#1a1a2e",
                "& fieldset": { borderColor: "#e5e4de" },
                "&:hover fieldset": { borderColor: "#7c3aed" },
                "&.Mui-focused fieldset": { borderColor: "#7c3aed" },
              },
            }}
          />
        </Box>

        {/* Divider */}
        <Box
          sx={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(90deg, #7c3aed, transparent)",
            opacity: 0.25,
          }}
        />

        {/* Meta info */}
        <Typography sx={{ fontSize: "12px", color: "#9ca3af", lineHeight: 1.9 }}>
          <Box component="span" sx={{ color: "#6b7280", fontWeight: 500 }}>
            Página {pagina}
          </Box>{" "}
          de {totalPaginas}
          <br />
          {filteredData.length} personajes mostrados
        </Typography>

        {/* Leyenda de estado */}
        <Box sx={{ mt: "auto", display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography
            sx={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#c4c4c0",
              mb: 0.5,
            }}
          >
            Estado
          </Typography>
          {[
            { label: "Vivo", color: "#7c3aed" },
            { label: "Muerto", color: "#ef4444" },
            { label: "Desconocido", color: "#9ca3af" },
          ].map((s) => (
            <Box
              key={s.label}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: s.color,
                  flexShrink: 0,
                }}
              />
              <Typography sx={{ fontSize: "12px", color: "#6b7280" }}>
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ─── MAIN ─── */}
      <Box
        sx={{
          flex: 1,
          px: { xs: 3, md: 4.5 },
          py: { xs: 4, md: 4.5 },
          overflowY: "auto",
          maxHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* Loading */}
        {loading ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: 12,
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "2px solid #e5e4de",
                borderTop: "2px solid #7c3aed",
                animation: "spin 0.75s linear infinite",
                "@keyframes spin": {
                  from: { transform: "rotate(0deg)" },
                  to: { transform: "rotate(360deg)" },
                },
              }}
            />
            <Typography
              sx={{
                fontSize: "11px",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              Cargando personajes…
            </Typography>
          </Box>
        ) : (
          <>
            {/* Cards */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <Card
                    key={item.id}
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      background: "#ffffff",
                      border: "1px solid #e5e4de",
                      borderRadius: "8px",
                      overflow: "hidden",
                      boxShadow: "none",
                      opacity: 0,
                      animation: `slideIn 0.45s ease ${index * 0.04}s forwards`,
                      "@keyframes slideIn": {
                        from: { opacity: 0, transform: "translateX(-20px)" },
                        to: { opacity: 1, transform: "translateX(0)" },
                      },
                      "&:hover": {
                        borderColor: "#7c3aed",
                        boxShadow: "4px 0 28px rgba(124,58,237,0.10)",
                        transform: "translateX(5px)",
                      },
                      transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
                    }}
                  >
                    {/* Imagen */}
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.name}
                      sx={{
                        width: "110px",
                        minHeight: "110px",
                        objectFit: "cover",
                        flexShrink: 0,
                        display: "block",
                      }}
                    />

                    {/* Contenido */}
                    <CardContent
                      sx={{
                        flex: 1,
                        px: 2.5,
                        py: 2.25,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        "&:last-child": { pb: 2.25 },
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#1a1a2e",
                            lineHeight: 1.2,
                            mb: 0.5,
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "1.5px",
                            color: "#9ca3af",
                            mb: 1.25,
                          }}
                        >
                          {item.species}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#6b7280",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            "&::before": {
                              content: '""',
                              display: "inline-block",
                              width: "18px",
                              height: "1px",
                              background: "#7c3aed",
                              opacity: 0.5,
                            },
                          }}
                        >
                          {item.location.name}
                        </Typography>
                      </Box>

                      {/* Badge de estado */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          fontSize: "11px",
                          textTransform: "uppercase",
                          letterSpacing: "1.5px",
                          px: 1.5,
                          py: 0.6,
                          borderRadius: "100px",
                          background: statusBg(item.status),
                          color: statusColor(item.status),
                          flexShrink: 0,
                          alignSelf: "center",
                        }}
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: statusColor(item.status),
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: "11px",
                            letterSpacing: "1.5px",
                            textTransform: "uppercase",
                            color: "inherit",
                            fontWeight: 500,
                          }}
                        >
                          {statusLabel(item.status)}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Box sx={{ textAlign: "center", py: 10 }}>
                  <Typography sx={{ color: "#9ca3af", fontSize: "14px" }}>
                    No se encontraron personajes.
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Paginación */}
            {!search && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mt: 4.5,
                  gap: 0,
                }}
              >
                <Button
                  disabled={pagina === 1}
                  onClick={() => setPagina((p) => p - 1)}
                  sx={{
                    border: "1px solid #e5e4de",
                    borderRadius: "4px 0 0 4px",
                    background: "#ffffff",
                    color: "#6b7280",
                    fontSize: "12px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    px: 2.5,
                    py: 1.1,
                    "&:hover": { borderColor: "#7c3aed", color: "#7c3aed" },
                  }}
                >
                  ← Anterior
                </Button>
                <Box
                  sx={{
                    px: 2.5,
                    py: 1.1,
                    borderTop: "1px solid #e5e4de",
                    borderBottom: "1px solid #e5e4de",
                    background: "#fafaf7",
                    fontSize: "12px",
                    color: "#9ca3af",
                    letterSpacing: "1px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {pagina} / {totalPaginas}
                </Box>
                <Button
                  disabled={pagina === totalPaginas}
                  onClick={() => setPagina((p) => p + 1)}
                  sx={{
                    border: "1px solid #e5e4de",
                    borderRadius: "0 4px 4px 0",
                    background: "#ffffff",
                    color: "#6b7280",
                    fontSize: "12px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    px: 2.5,
                    py: 1.1,
                    "&:hover": { borderColor: "#7c3aed", color: "#7c3aed" },
                  }}
                >
                  Siguiente →
                </Button>
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default Api;