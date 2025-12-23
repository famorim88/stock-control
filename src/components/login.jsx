import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Box, Button, TextField, Typography, Paper } from '@mui/material'


export function Login() {
const { signIn, signUp } = useAuth()
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')


return (
<Box
sx={{
height: '100vh',
display: 'flex',
alignItems: 'center',
justifyContent: 'center'
}}
>
<Paper sx={{ p: 4, width: 320 }}>
<Typography variant="h6" gutterBottom>
Login
</Typography>


<TextField
label="Email"
fullWidth
margin="normal"
onChange={e => setEmail(e.target.value)}
/>
<TextField
label="Senha"
type="password"
fullWidth
margin="normal"
onChange={e => setPassword(e.target.value)}
/>


<Button
variant="contained"
fullWidth
sx={{ mt: 2 }}
onClick={() => signIn(email, password)}
>
Entrar
</Button>


<Button
fullWidth
sx={{ mt: 1 }}
onClick={() => signUp(email, password)}
>
Cadastrar
</Button>
</Paper>
</Box>
)
}