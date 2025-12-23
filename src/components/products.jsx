import { useState } from 'react'
import { useProducts } from '../contexts/products'
import {
    Box,
    TextField,
    Button,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Paper
} from '@mui/material'


export function Products() {
    const { products, addProduct, removeProduct } = useProducts()
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')


    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5">Produtos</Typography>


            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField label="Nome" onChange={e => setName(e.target.value)} />
                <TextField label="Preço" type="number" onChange={e => setPrice(e.target.value)} />
                <TextField label="Estoque inicial" type="number" onChange={e => setStock(e.target.value)} />
                <Button variant="contained" onClick={() => addProduct({ name, price, stock })}>
                    Adicionar
                </Button>
            </Box>


            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nome</TableCell>
                            <TableCell>Preço</TableCell>
                            <TableCell>Estoque</TableCell>
                            <TableCell>Ações</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map(p => (
                            <TableRow key={p.id}>
                                <TableCell>{p.name}</TableCell>
                                <TableCell>R$ {p.price}</TableCell>
                                <TableCell>{p.stock}</TableCell>
                                <TableCell>
                                    <Button color="error" onClick={() => removeProduct(p.id)}>
                                        Excluir
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    )
}