import { useEffect, useState } from 'react'
import {
Box,
Button,
Typography,
Table,
TableHead,
TableRow,
TableCell,
TableBody,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
TextField,
MenuItem
} from '@mui/material'
import { supabase } from '../lib/supabase'
import { useProducts } from '../contexts/ProductsContext'



export function Sales() {
const { products, loadProducts } = useProducts()
const [sales, setSales] = useState([])
const [open, setOpen] = useState(false)
const [productId, setProductId] = useState('')
const [quantity, setQuantity] = useState(1)


async function loadSales() {
const { data } = await supabase
.from('sales')
.select('*')
.order('created_at', { ascending: false })
setSales(data)
}


async function createSale() {
const product = products.find(p => p.id === productId)
if (!product || quantity > product.stock) return alert('Estoque insuficiente')


const total = product.price * quantity


const { data: sale } = await supabase
.from('sales')
.insert({ total })
.select()
.single()


await supabase.from('sales_products').insert({
sale_id: sale.id,
product_id: product.id,
quantity
})


await supabase
.from('products')
.update({ stock: product.stock - quantity })
.eq('id', product.id)


setOpen(false)
loadSales()
loadProducts()
}


useEffect(() => {
loadSales()
}, [])

return (
<Box sx={{ p: 3 }}>
<Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
<Typography variant="h5">Vendas</Typography>
<Button variant="contained" onClick={() => setOpen(true)}>
Nova venda
</Button>
</Box>


<Table sx={{ mt: 2 }}>
<TableHead>
<TableRow>
<TableCell>ID</TableCell>
<TableCell>Total</TableCell>
<TableCell>Data</TableCell>
</TableRow>
</TableHead>
<TableBody>
{sales.map(s => (
<TableRow key={s.id}>
<TableCell>{s.id}</TableCell>
<TableCell>R$ {s.total}</TableCell>
<TableCell>{new Date(s.created_at).toLocaleString()}</TableCell>
</TableRow>
))}
</TableBody>
</Table>


<Dialog open={open} onClose={() => setOpen(false)}>
<DialogTitle>Nova venda</DialogTitle>
<DialogContent>
<TextField
select
label="Produto"
fullWidth
margin="normal"
onChange={e => setProductId(e.target.value)}
>
{products.map(p => (
<MenuItem key={p.id} value={p.id}>
{p.name} (Estoque: {p.stock})
</MenuItem>
))}
</TextField>


<TextField
label="Quantidade"
type="number"
fullWidth
margin="normal"
value={quantity}
onChange={e => setQuantity(Number(e.target.value))}
/>
</DialogContent>
<DialogActions>
<Button onClick={() => setOpen(false)}>Cancelar</Button>
<Button variant="contained" onClick={createSale}>Salvar</Button>
</DialogActions>
</Dialog>
</Box>
)
}