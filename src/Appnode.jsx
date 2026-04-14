import { useEffect, useState } from 'react';
import { getclientess } from './features/auth/services/clientes.service';
import { useAuth } from './features/auth/context/auth.context';

import {
    Box,
    Typography,
    Paper,
    Grid,
    Button
} from '@mui/material';

import { useNavigate } from "react-router-dom";

// IMPORTS QUE TE FALTABAN
import ClientesForm from './features/auth/components/clientesForm';
import ClientesList from './features/auth/components/clientesList';

export default function Dashboard() {

    const { user, logout, isAuth } = useAuth();
    const navigate = useNavigate();

    const [clientess, setclientess] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleLogout = () => {
        logout();
        window.location.href = "https://paginafinal-react.vercel.app/";
    };

    const loadclientess = async () => {
        try {
            setLoading(true);
            const res = await getclientess();
            setclientess(res.data || res);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadclientess();
    }, []);

    return (
        <Box sx={{ p: 3 }}>

            {/* HEADER */}
            <Paper
                sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: 3,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <Box>
                    <Typography variant="h5" fontWeight="bold">
                        Dashboard clientes 
                    </Typography>

                    <Typography variant="body2">
                        Bienvenido: {user?.email}
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    color="error"
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </Button>
            </Paper>

            {/* STATS */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                        <Typography variant="h6">
                            Total clientes
                        </Typography>

                        <Typography variant="h4" fontWeight="bold">
                            {clientess.length}
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* FORM + LIST */}
            <Grid container spacing={3}>

                <Grid size={{ xs: 12, md: 4 }}>
                    <ClientesForm onSaved={loadclientess} />
                </Grid>

                <Grid size={{ xs: 12, md: 8 }}>
                    {loading ? (
                        <Typography>Cargando...</Typography>
                    ) : (
                        <ClientesList
                            items={clientess}
                            onChange={loadclientess}
                        />
                    )}
                </Grid>

            </Grid>

        </Box>
    );
}