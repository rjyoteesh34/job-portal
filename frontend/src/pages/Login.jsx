import { useState } from 'react';
import axios from 'axios';
import { Container, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/auth/token/', form);
      localStorage.setItem('token', res.data.access);
      window.dispatchEvent(new Event('storage'));
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid username or password!');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>Login</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField label="Username" name="username" onChange={handleChange} fullWidth />
        <TextField label="Password" name="password" type="password" onChange={handleChange} fullWidth />
        <Button variant="contained" size="large" onClick={handleSubmit}>Login</Button>
        <Button href="/register">Don't have an account? Register</Button>
      </Box>
    </Container>
  );
}

export default Login;