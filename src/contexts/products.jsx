import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'


const ProductsContext = createContext()


export function ProductsProvider({ children }) {
const [products, setProducts] = useState([])


async function loadProducts() {
const { data } = await supabase.from('products').select('*')
setProducts(data)
}


async function addProduct(product) {
await supabase.from('products').insert(product)
loadProducts()
}


async function removeProduct(id) {
await supabase.from('products').delete().eq('id', id)
loadProducts()
}


useEffect(() => {
loadProducts()
}, [])


return (
<ProductsContext.Provider value={{ products, addProduct, removeProduct }}>
{children}
</ProductsContext.Provider>
)
}


export const useProducts = () => useContext(ProductsContext)