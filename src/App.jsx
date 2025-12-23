import { AuthProvider, useAuth } from './contexts/auth'
import { ProductsProvider } from './contexts/products'
import { Products } from './components/Products'
import { Sales } from './components/Sales'
import { Login } from './components/Login'


function PrivateApp() {
const { user, loading, signOut } = useAuth()


if (loading) return <p>Carregando...</p>


if (!user) return <Login />


return (
<>
<button onClick={signOut}>Logout</button>
<ProductsProvider>
<Products />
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