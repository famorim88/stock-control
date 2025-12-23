import { useState } from 'react'
import { Box, Button, MenuItem, TextField, Typography } from '@mui/material'
import { supabase } from '../lib/supabase'
import { useProducts } from '../contexts/ProductsContext'


export function StockEntry() {
const { products, loadProducts } = useProducts()
const [productId, setProductId] = useState('')
const [quantity, setQuantity] = useState(0)


async function addStock() {
const product = products.find(p => p.id === productId)
if (!product) return


await supabase
.from('products')
.update({ stock: product.stock + quantity })
.eq('id', product.id)


setQuantity(0)
loadProducts()
}


return (
<Box sx={{ p: 3 }}>
<Typography variant="h5">Entrada de estoque</Typography>


<TextField
select
fullWidth
label="Produto"
margin="normal"
onChange={e => setProductId(e.target.value)}
>
{products.map(p => (
<MenuItem key={p.id} value={p.id}>
{p.name}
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


<Button variant="contained" onClick={addStock}>
Registrar entrada
</Button>
</Box>
)
}