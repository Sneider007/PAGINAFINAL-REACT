import { useState } from 'react';
import { eliminarclientes, actualizarclientes } from '../services/clientes.service';

import {
    TableRow,
    TableCell,
    TextField,
    IconButton,
    Tooltip
} from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';

export default function ClientesItem({ clientes, onChange }) {

    const [edit, setEdit] = useState(false);
    const [form, setForm] = useState(clientes);
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        //  manejar contacto (objeto anidado)
        if (name === 'telefono' || name === 'email') {
            setForm(f => ({
                ...f,
                contacto: {
                    ...f.contacto,
                    [name]: value
                }
            }));
        } else {
            setForm(f => ({ ...f, [name]: value }));
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);

            await actualizarclientes(clientes._id, form);

            setEdit(false);
            onChange?.();

        } catch (err) {
            console.error(err);
            alert('Error actualizando clientes');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('¿Eliminar clientes?')) return;

        try {
            await eliminarclientes(clientes._id);
            onChange?.();
        } catch (err) {
            console.error(err);
            alert('Error eliminando clientes');
        }
    };

    const handleCancel = () => {
        setEdit(false);
        setForm(clientes);
    };

    return (
        <TableRow hover>

            {/* RAZÓN SOCIAL */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="razon_social"
                        value={form.razon_social}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.razon_social}
            </TableCell>

            {/* TELÉFONO */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="telefono"
                        value={form.contacto?.telefono || ''}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.contacto?.telefono}
            </TableCell>

            {/* EMAIL */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="email"
                        value={form.contacto?.email || ''}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.contacto?.email}
            </TableCell>

            {/* DIRECCIÓN */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="direccion"
                        value={form.direccion}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.direccion}
            </TableCell>

            {/* CIUDAD */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="ciudad"
                        value={form.ciudad}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.ciudad}
            </TableCell>

            {/* PUNTOS */}
            <TableCell>
                {edit ? (
                    <TextField
                        name="puntos_fidelidad"
                        type="number"
                        value={form.puntos_fidelidad}
                        onChange={handleChange}
                        size="small"
                    />
                ) : clientes.puntos_fidelidad}
            </TableCell>

            {/* ACCIONES */}
            <TableCell>
                {edit ? (
                    <>
                        <Tooltip title="Guardar">
                            <IconButton onClick={handleSave} disabled={saving}>
                                <SaveIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Cancelar">
                            <IconButton onClick={handleCancel}>
                                <CloseIcon />
                            </IconButton>
                        </Tooltip>
                    </>
                ) : (
                    <>
                        <Tooltip title="Editar">
                            <IconButton onClick={() => setEdit(true)}>
                                <EditIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Eliminar">
                            <IconButton onClick={handleDelete}>
                                <DeleteIcon />
                            </IconButton>
                        </Tooltip>
                    </>
                )}
            </TableCell>

        </TableRow>
    );
}