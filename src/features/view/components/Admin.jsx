import * as React from "react";
import { useState } from "react";
import {
  Box, Typography, Button, TextField,
  Card, CardContent, IconButton, Dialog,
  DialogContent
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import HotelIcon from "@mui/icons-material/Hotel";

const habitacionesIniciales = [
  {
    id: 1,
    nombre: "Habitación Individual",
    descripcion: "Incluye cama sencilla, baño privado, WiFi, televisión y servicio de limpieza diario.",
    precio: "150.000",
    imagen: "/img/habitacion1.jpg"
  },
  {
    id: 2,
    nombre: "Habitación Doble",
    descripcion: "Cuenta con cama doble, aire acondicionado, baño privado, TV y desayuno incluido.",
    precio: "250.000",
    imagen: "/img/habitacion2.jpg"
  },
  {
    id: 3,
    nombre: "Suite",
    descripcion: "Habitación amplia con sala, cama king, jacuzzi, minibar y vista panorámica.",
    precio: "450.000",
    imagen: "/img/habitacion3.jpg"
  },
]

const habitacionVacia = {
  nombre: "",
  descripcion: "",
  precio: "",
  imagen: ""
}

export const Admin = () => {
  const [habitaciones, setHabitaciones] = useState(habitacionesIniciales)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState(false)
  const [habitacionActual, setHabitacionActual] = useState(habitacionVacia)
  const [editandoId, setEditandoId] = useState(null)
  const [eliminarId, setEliminarId] = useState(null)
  const [error, setError] = useState("")

  // ABRIR MODAL CREAR
  const abrirCrear = () => {
    setHabitacionActual(habitacionVacia)
    setEditandoId(null)
    setError("")
    setModalOpen(true)
  }

  // ABRIR MODAL EDITAR
  const abrirEditar = (habitacion) => {
    setHabitacionActual({ ...habitacion })
    setEditandoId(habitacion.id)
    setError("")
    setModalOpen(true)
  }

  // CONFIRMAR ELIMINAR
  const confirmarEliminar = (id) => {
    setEliminarId(id)
    setDeleteDialog(true)
  }

  // ELIMINAR
  const eliminar = () => {
    setHabitaciones((prev) => prev.filter((h) => h.id !== eliminarId))
    setDeleteDialog(false)
    setEliminarId(null)
  }

  // GUARDAR (crear o editar)
  const guardar = () => {
    if (!habitacionActual.nombre.trim() ||
        !habitacionActual.descripcion.trim() ||
        !habitacionActual.precio.trim()) {
      setError("Por favor completa todos los campos obligatorios.")
      return
    }

    if (editandoId !== null) {
      // EDITAR
      setHabitaciones((prev) =>
        prev.map((h) => h.id === editandoId ? { ...habitacionActual, id: editandoId } : h)
      )
    } else {
      // CREAR
      const nuevoId = Date.now()
      setHabitaciones((prev) => [...prev, { ...habitacionActual, id: nuevoId }])
    }

    setModalOpen(false)
    setHabitacionActual(habitacionVacia)
    setEditandoId(null)
    setError("")
  }

  return (
    <Box sx={{
      background: "#111111",
      minHeight: "100vh",
      px: { xs: 2, sm: 4, md: 8 },
      py: { xs: 6, md: 10 },
    }}>

      {/* ENCABEZADO */}
      <Box sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
        mb: 6,
        animation: "fadeSlideUp 0.7s ease forwards",
        "@keyframes fadeSlideUp": {
          from: { opacity: 0, transform: "translateY(30px)" },
          to:   { opacity: 1, transform: "translateY(0)" }
        }
      }}>
        <Box>
          <Typography sx={{
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "3.5px",
            color: "#52b788",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            mb: 1.5,
            "&::before": {
              content: '""',
              display: "inline-block",
              width: "28px",
              height: "1px",
              background: "#52b788"
            }
          }}>
            Panel de administración
          </Typography>

          <Typography sx={{
            fontSize: { xs: "26px", md: "38px" },
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            color: "#ffffff",
            lineHeight: 1.15
          }}>
            Gestión de{" "}
            <Box component="span" sx={{ color: "#52b788", fontStyle: "italic" }}>
              habitaciones
            </Box>
          </Typography>

          <Typography sx={{
            fontSize: "13px",
            color: "#666666",
            mt: 1,
            fontWeight: 300
          }}>
            {habitaciones.length} habitacion{habitaciones.length !== 1 ? "es" : ""} registrada{habitaciones.length !== 1 ? "s" : ""}
          </Typography>
        </Box>

        <Button
          onClick={abrirCrear}
          startIcon={<AddIcon />}
          sx={{
            background: "#52b788",
            color: "#111111",
            borderRadius: "4px",
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            py: 1.2,
            whiteSpace: "nowrap",
            transition: "0.3s",
            "&:hover": {
              background: "#3fa070",
              boxShadow: "0 8px 24px rgba(82,183,136,0.3)",
              transform: "translateY(-2px)"
            }
          }}
        >
          Nueva habitación
        </Button>
      </Box>

      {/* LÍNEA DIVISORA */}
      <Box sx={{
        width: "100%",
        height: "1px",
        background: "linear-gradient(90deg, #52b788, transparent)",
        mb: 6,
        opacity: 0.3
      }} />

      {/* TABLA / CARDS */}
      {habitaciones.length === 0 ? (
        <Box sx={{
          textAlign: "center",
          py: 12,
          border: "1px dashed #2e2e2e",
          borderRadius: "4px"
        }}>
          <HotelIcon sx={{ fontSize: 48, color: "#2e2e2e", mb: 2 }} />
          <Typography sx={{ color: "#444444", fontSize: "15px", fontWeight: 300 }}>
            No hay habitaciones registradas
          </Typography>
          <Typography sx={{ color: "#333333", fontSize: "13px", mt: 0.5 }}>
            Crea una nueva habitación con el botón de arriba
          </Typography>
        </Box>
      ) : (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2
        }}>
          {habitaciones.map((h, index) => (
            <Card
              key={h.id}
              sx={{
                background: "#1a1a1a",
                border: "1px solid #2e2e2e",
                borderRadius: "4px",
                boxShadow: "none",
                opacity: 0,
                transform: "translateY(20px)",
                animation: `fadeIn 0.5s ease ${index * 0.08}s forwards`,
                "@keyframes fadeIn": {
                  to: { opacity: 1, transform: "translateY(0)" }
                },
                "&:hover": {
                  borderColor: "#52b788",
                }
              }}
            >
              <CardContent sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
                p: "20px 24px !important"
              }}>

                {/* IMAGEN + INFO */}
                <Box sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: 2,
                  flex: 1
                }}>

                  {/* IMAGEN */}
                  <Box sx={{
                    width: { xs: "100%", sm: "80px" },
                    height: { xs: "140px", sm: "60px" },
                    borderRadius: "4px",
                    overflow: "hidden",
                    flexShrink: 0,
                    background: "#2e2e2e",
                    border: "1px solid #3a3a3a"
                  }}>
                    {h.imagen ? (
                      <img
                        src={h.imagen}
                        alt={h.nombre}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          filter: "grayscale(30%) brightness(0.8)"
                        }}
                      />
                    ) : (
                      <Box sx={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <HotelIcon sx={{ color: "#444444", fontSize: 24 }} />
                      </Box>
                    )}
                  </Box>

                  {/* TEXTO */}
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{
                      fontSize: { xs: "15px", md: "16px" },
                      fontWeight: 600,
                      fontFamily: "'Playfair Display', serif",
                      color: "#ffffff",
                      mb: 0.5
                    }}>
                      {h.nombre}
                    </Typography>

                    <Typography sx={{
                      fontSize: "13px",
                      color: "#666666",
                      fontWeight: 300,
                      lineHeight: 1.6,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    }}>
                      {h.descripcion}
                    </Typography>
                  </Box>
                </Box>

                {/* PRECIO + ACCIONES */}
                <Box sx={{
                  display: "flex",
                  flexDirection: { xs: "row", sm: "column", md: "row" },
                  alignItems: "center",
                  gap: { xs: 2, sm: 1, md: 2 },
                  flexShrink: 0
                }}>
                  <Typography sx={{
                    fontSize: "14px",
                    color: "#52b788",
                    fontWeight: 600,
                    whiteSpace: "nowrap"
                  }}>
                    $ {h.precio}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton
                      onClick={() => abrirEditar(h)}
                      sx={{
                        border: "1px solid #2e2e2e",
                        borderRadius: "4px",
                        color: "#aaaaaa",
                        p: 0.8,
                        transition: "0.3s",
                        "&:hover": {
                          borderColor: "#52b788",
                          color: "#52b788",
                          background: "rgba(82,183,136,0.08)"
                        }
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      onClick={() => confirmarEliminar(h.id)}
                      sx={{
                        border: "1px solid #2e2e2e",
                        borderRadius: "4px",
                        color: "#aaaaaa",
                        p: 0.8,
                        transition: "0.3s",
                        "&:hover": {
                          borderColor: "#e63946",
                          color: "#e63946",
                          background: "rgba(230,57,70,0.08)"
                        }
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>

              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* MODAL CREAR / EDITAR */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: "#1a1a1a",
            border: "1px solid #2e2e2e",
            borderRadius: "4px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.6)"
          }
        }}
      >
        <DialogContent sx={{ p: { xs: 3, md: 4 } }}>

          {/* HEADER MODAL */}
          <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3
          }}>
            <Box>
              <Box sx={{ width: "28px", height: "1px", background: "#52b788", mb: 1.5, opacity: 0.7 }} />
              <Typography sx={{
                fontSize: "20px",
                fontWeight: 700,
                fontFamily: "'Playfair Display', serif",
                color: "#ffffff"
              }}>
                {editandoId ? "Editar habitación" : "Nueva habitación"}
              </Typography>
            </Box>

            <IconButton
              onClick={() => setModalOpen(false)}
              sx={{ color: "#666666", "&:hover": { color: "#ffffff" } }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* FORMULARIO */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>

            <TextField
              label="Nombre *"
              fullWidth
              value={habitacionActual.nombre}
              onChange={(e) => setHabitacionActual({ ...habitacionActual, nombre: e.target.value })}
              sx={inputStyle}
            />

            <TextField
              label="Descripción *"
              fullWidth
              multiline
              rows={3}
              value={habitacionActual.descripcion}
              onChange={(e) => setHabitacionActual({ ...habitacionActual, descripcion: e.target.value })}
              sx={inputStyle}
            />

            <TextField
              label="Precio por noche *"
              fullWidth
              value={habitacionActual.precio}
              onChange={(e) => setHabitacionActual({ ...habitacionActual, precio: e.target.value })}
              sx={inputStyle}
            />

            <TextField
              label="URL de imagen (opcional)"
              fullWidth
              value={habitacionActual.imagen}
              onChange={(e) => setHabitacionActual({ ...habitacionActual, imagen: e.target.value })}
              sx={inputStyle}
            />

            {/* ERROR */}
            {error && (
              <Typography sx={{
                fontSize: "13px",
                color: "#e63946",
                background: "rgba(230,57,70,0.08)",
                border: "1px solid rgba(230,57,70,0.2)",
                borderRadius: "4px",
                px: 2,
                py: 1
              }}>
                {error}
              </Typography>
            )}

            {/* BOTONES */}
            <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
              <Button
                fullWidth
                onClick={() => setModalOpen(false)}
                sx={{
                  border: "1px solid #2e2e2e",
                  color: "#aaaaaa",
                  borderRadius: "4px",
                  textTransform: "none",
                  transition: "0.3s",
                  "&:hover": { borderColor: "#ffffff", color: "#ffffff" }
                }}
              >
                Cancelar
              </Button>

              <Button
                fullWidth
                onClick={guardar}
                sx={{
                  background: "#52b788",
                  color: "#111111",
                  borderRadius: "4px",
                  textTransform: "none",
                  fontWeight: 600,
                  transition: "0.3s",
                  "&:hover": {
                    background: "#3fa070",
                    boxShadow: "0 8px 24px rgba(82,183,136,0.3)"
                  }
                }}
              >
                {editandoId ? "Guardar cambios" : "Crear habitación"}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {/* DIALOG CONFIRMAR ELIMINAR */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        PaperProps={{
          sx: {
            background: "#1a1a1a",
            border: "1px solid #2e2e2e",
            borderRadius: "4px",
            p: 1
          }
        }}
      >
        <DialogContent sx={{ p: 3 }}>
          <Typography sx={{
            fontSize: "18px",
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            color: "#ffffff",
            mb: 1
          }}>
            ¿Eliminar habitación?
          </Typography>

          <Typography sx={{ fontSize: "13px", color: "#666666", mb: 3, fontWeight: 300 }}>
            Esta acción no se puede deshacer.
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              fullWidth
              onClick={() => setDeleteDialog(false)}
              sx={{
                border: "1px solid #2e2e2e",
                color: "#aaaaaa",
                borderRadius: "4px",
                textTransform: "none",
                "&:hover": { borderColor: "#ffffff", color: "#ffffff" }
              }}
            >
              Cancelar
            </Button>

            <Button
              fullWidth
              onClick={eliminar}
              sx={{
                background: "#e63946",
                color: "#ffffff",
                borderRadius: "4px",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  background: "#c1121f",
                  boxShadow: "0 8px 24px rgba(230,57,70,0.3)"
                }
              }}
            >
              Eliminar
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

    </Box>
  )
}

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    borderRadius: "4px",
    "& fieldset": { borderColor: "#2e2e2e" },
    "&:hover fieldset": { borderColor: "#52b788" },
    "&.Mui-focused fieldset": { borderColor: "#52b788" }
  },
  "& .MuiInputLabel-root": { color: "#888888" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#52b788" },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#52b788"
  }
}