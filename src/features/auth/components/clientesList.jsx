import ClientesItem from './clientesItem';

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box
} from '@mui/material';

export default function ClientesList({ items, onChange }) {

    if (!items?.length) {
        return (
            <Box
                sx={{
                    p: 4,
                    textAlign: 'center',
                    borderRadius: 3,
                    boxShadow: 2
                }}
            >
                <Typography variant="h6">
                    No hay clientes 
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer
            component={Paper}
            sx={{
                borderRadius: 3,
                boxShadow: 3,
                overflowX: 'auto'
            }}
        >
            <Table>

                <TableHead>
                    <TableRow
                        sx={{
                            backgroundColor: '#7c3aed'
                        }}
                    >
                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Razón Social
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Teléfono
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Email
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Dirección
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Ciudad
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Puntos
                        </TableCell>

                        <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>
                            Acciones
                        </TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {items.map((clientes) => (
                        <ClientesItem
                            key={clientes._id}
                            clientes={clientes}
                            onChange={onChange}
                        />
                    ))}
                </TableBody>

            </Table>
        </TableContainer>
    );
}