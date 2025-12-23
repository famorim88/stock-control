import { AuthProvider, useAuth } from './contexts/auth'
import { ProductsProvider } from './contexts/products'
import { Products } from './components/products'
import { Sales } from './components/sales'
import {StockEntry} from './components/stockentry'
import { Login } from './components/login'


function PrivateApp() {
const { user, loading, signOut } = useAuth()


if (loading) return <p>Carregando...</p>


if (!user) return <Login />


return (
<>
<button onClick={signOut}>Logout</button>
<ProductsProvider>
<Products />
<StockEntry/>
<Sales />
</ProductsProvider>
</>
)
}


export default function App() {
return (
<AuthProvider>
<PrivateApp />
</AuthProvider>
)
}