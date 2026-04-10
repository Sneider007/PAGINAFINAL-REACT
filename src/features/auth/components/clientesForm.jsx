import { useState } from 'react';
import { crearclientes } from '../services/clientes.service';

import {
    Box,
    TextField,
    Button,
    Typography
} from '@mui/material';

export default function ClientesForm({ onSaved }) {

    const [form, setForm] = useState({
        razon_social: '',
        telefono: '',
        email: '',
        direccion: '',
        ciudad: '',
        puntos_fidelidad: 0
    });

    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm(f => ({ ...f, [name]: value }));

        setErrors(prev => ({
            ...prev,
            [name]: value.trim() === '' ? 'Este campo es obligatorio' : ''
        }));
    };

    const isValid =
        form.razon_social.trim() &&
        form.telefono.trim() &&
        form.email.trim() &&
        form.direccion.trim() &&
        form.ciudad.trim();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isValid) {
            return alert('Todos los campos son obligatorios');
        }

        try {
            setSaving(true);

            await crearclientes({
                razon_social: form.razon_social,
                contacto: {
                    telefono: form.telefono,
                    email: form.email
                },
                direccion: form.direccion,
                ciudad: form.ciudad,
                puntos_fidelidad: Number(form.puntos_fidelidad) || 0
            });

            setForm({
                razon_social: '',
                telefono: '',
                email: '',
                direccion: '',
                ciudad: '', 
                puntos_fidelidad: 0
            });

            setErrors({});
            onSaved?.();

            alert('clientes creado correctamente 🔥');

        } catch (err) {
            console.error(err);
            alert('Error creando clientes');
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                mb: 4
            }}
        >
            <Typography variant="h6" fontWeight="bold" mb={2}>
                Nuevo clientes
            </Typography>

            <TextField
                name="razon_social"
                label="Razón Social *"
                fullWidth
                value={form.razon_social}
                onChange={handleChange}
                sx={{ mb: 2 }}
            />

            <TextField
                name="telefono"
                label="Teléfono *"
                fullWidth
                value={form.telefono}
                onChange={handleChange}
                sx={{ mb: 2 }}
            />

            <TextField
                name="email"
                label="Email *"
                fullWidth
                value={form.email}
                onChange={handleChange}
                sx={{ mb: 2 }}
            />

            <TextField
                name="direccion"
                label="Dirección *"
                fullWidth
                value={form.direccion}
                onChange={handleChange}
                sx={{ mb: 2 }}
            />

            <TextField
                name="ciudad"
                label="Ciudad *"
                fullWidth
                value={form.ciudad}
                onChange={handleChange}
                sx={{ mb: 2 }}
            />

            <TextField
                name="puntos_fidelidad"
                label="Puntos de Fidelidad"
                type="number"
                fullWidth
                value={form.puntos_fidelidad}
                onChange={handleChange}
            />

            <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={!isValid || saving}
                sx={{
                    mt: 3,
                    height: '45px',
                    borderRadius: 2,
                    fontWeight: 'bold',
                    backgroundColor: '#7c3aed'
                }}
            >
                {saving ? 'Guardando...' : 'Guardar clientes'}
            </Button>
        </Box>
    );
}