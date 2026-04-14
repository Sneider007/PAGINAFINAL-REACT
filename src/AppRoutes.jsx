import { Routes, Route } from "react-router-dom";
import { Toolbar, Box } from "@mui/material";

// layout
import { Header } from "./features/layout/components/Header";
import { Foter } from "./features/layout/components/Foter";
import { Content } from "./features/layout/components/Content";

// vistas
import { Sesion } from "./features/view/components/Sesion";
import Api from "./features/view/components/Api";
import About from "./features/view/components/gastos";
import Nosotros from "./features/view/components/nosotros";
import { Admin } from "./features/view/components/Admin";

// dashboard de clientes
import PrivateRoute from "./shared/components/PrivateRoute";

export const AppRoutes = () => {
  return (
      <Box
        sx={{
          minHeight: { xs: "100dvh", sm: "100vh" },
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        <Header />

        <Toolbar
          sx={{
            minHeight: { xs: "56px", sm: "64px" },
          }}
        />

        <Box
          sx={{
            flexGrow: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/habitaciones" element={<About />} />
            <Route path="/reservas" element={<Api />} />
            <Route path="/perfil" element={<Sesion />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/clientes" element={<PrivateRoute />} />
          </Routes>
        </Box>

        <Foter />
      </Box>
  );
};

export default AppRoutes;