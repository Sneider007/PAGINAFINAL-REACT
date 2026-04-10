import * as React from "react";
import { useState } from "react";
import { Typography, Box, Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { loginRequest, registerRequest } from "../../auth/services/clientes.service";
import { useAuth } from "../../auth/context/auth.context";

export const Sesion = () => {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const [errorCorreo, setErrorCorreo] = useState("");
  const [errorPassword, setErrorPassword] = useState("");

  const [vista, setVista] = useState("login");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {

    setErrorCorreo("");
    setErrorPassword("");
    setLoading(true);

    if (!correo || !password) {
      setErrorCorreo("Por favor complete el campo");
      setErrorPassword("Por favor complete el campo");
      setLoading(false);
      return;
    }

    if (!correo.includes("@")) {
      setErrorCorreo("Correo inválido");
      setLoading(false);
      return;
    }

    try {
      const res = await loginRequest({
        email: correo,
        password: password
      });

      console.log("Login exitoso:", res);

      if (res.data && res.data.token) {
        login(res.data.token);

        if (res.data.user) {
          localStorage.setItem('user', JSON.stringify(res.data.user));
        }

        navigate("/clientes");
      }

    } catch (error) {
      console.error("Error en el inicio de sesión:", error);
      setErrorCorreo("Credenciales incorrectas");
      setErrorPassword("Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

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
          width: { xs: "95%", sm: "85%", md: "900px" },
          background: "#ffffff",
          border: "1px solid #e5e4de",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >

        {/* IZQUIERDA */}
        <Box
          sx={{
            flex: 1,
            background: "linear-gradient(135deg, #ede9fe, #fafaf7)",
            p: { xs: 4, md: 5 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 3,
          }}
        >
          <Typography sx={{ fontSize: "12px", letterSpacing: "3px", color: "#7c3aed" }}>
            Plataforma financiera
          </Typography>

          <Typography sx={{ fontSize: "32px", fontWeight: 700 }}>
            Tu control financiero empieza aquí
          </Typography>
        </Box>

        {/* DERECHA */}
        <Box sx={{ flex: 1 }}>

          {/* TABS */}
          <Box sx={{ display: "flex", borderBottom: "1px solid #e5e4de" }}>
            {["login", "registro"].map((tab) => (
              <Box
                key={tab}
                onClick={() => setVista(tab)}
                sx={{
                  flex: 1,
                  py: 2,
                  textAlign: "center",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: vista === tab ? 600 : 400,
                  color: vista === tab ? "#7c3aed" : "#9ca3af",
                  borderBottom:
                    vista === tab
                      ? "2px solid #7c3aed"
                      : "2px solid transparent",
                }}
              >
                {tab === "login" ? "Iniciar sesión" : "Registrarse"}
              </Box>
            ))}
          </Box>

          {/* CONTENIDO */}
          <Box sx={{ p: 4 }}>
            {vista === "login" ? (
              <InicioSesion
                correo={correo}
                setCorreo={setCorreo}
                password={password}
                setPassword={setPassword}
                errorCorreo={errorCorreo}
                errorPassword={errorPassword}
                handleLogin={handleLogin}
              />
            ) : (
              <Registro />
            )}
          </Box>

        </Box>
      </Box>
    </Box>
  );
};


// LOGIN
const InicioSesion = ({
  correo,
  setCorreo,
  password,
  setPassword,
  errorCorreo,
  errorPassword,
  handleLogin
}) => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

    <TextField
      label="Correo"
      type="email"
      fullWidth
      sx={inputStyle}
      value={correo}
      onChange={(e) => setCorreo(e.target.value)}
      error={!!errorCorreo}
      helperText={errorCorreo}
    />

    <TextField
      label="Contraseña"
      type="password"
      fullWidth
      sx={inputStyle}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      error={!!errorPassword}
      helperText={errorPassword}
    />

    <Button sx={mainButton} onClick={handleLogin}>
      Ingresar
    </Button>

  </Box>
);


// REGISTRO
const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const [errores, setErrores] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegistro = async () => {
    setErrores({});
    const nuevosErrores = {};

    if (!nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!correo.trim()) nuevosErrores.correo = "El correo es obligatorio";
    else if (!correo.includes("@")) nuevosErrores.correo = "Correo inválido";
    if (!password) nuevosErrores.password = "La contraseña es obligatoria";
    else if (password.length < 6) nuevosErrores.password = "Mínimo 6 caracteres";
    if (password !== confirmar) nuevosErrores.confirmar = "Las contraseñas no coinciden";

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    try {
      setLoading(true);
      const res = await registerRequest({ name: nombre, email: correo, password });

      if (res.data?.token) {
        login(res.data.token, res.data.user);
        navigate("/clientes");
      }
    } catch (error) {
      console.error("Error al registrar usuario:", error);

      const status = error?.response?.status;
      const message = error?.response?.data?.message || "Error al registrarse, intenta de nuevo";

      if (status === 409) {
        setErrores({ correo: message || "El correo ya está registrado" });
      } else {
        setErrores({ correo: message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

      <TextField
        label="Nombre completo"
        fullWidth
        sx={inputStyle}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        error={!!errores.nombre}
        helperText={errores.nombre}
      />

      <TextField
        label="Correo"
        type="email"
        fullWidth
        sx={inputStyle}
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
        error={!!errores.correo}
        helperText={errores.correo}
      />

      <TextField
        label="Contraseña"
        type="password"
        fullWidth
        sx={inputStyle}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!!errores.password}
        helperText={errores.password}
      />

      <TextField
        label="Confirmar contraseña"
        type="password"
        fullWidth
        sx={inputStyle}
        value={confirmar}
        onChange={(e) => setConfirmar(e.target.value)}
        error={!!errores.confirmar}
        helperText={errores.confirmar}
      />

      <Button sx={mainButton} onClick={handleRegistro} disabled={loading}>
        {loading ? "Registrando..." : "Crear cuenta"}
      </Button>

    </Box>
  );
};


// ESTILOS
const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "6px",
  },
};

const mainButton = {
  background: "#7c3aed",
  color: "#fff",
};