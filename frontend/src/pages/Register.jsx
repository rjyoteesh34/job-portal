import { useState } from 'react';
import axios from 'axios';
import {
  Container, TextField, Button, Typography, Box, Alert,
  InputAdornment, IconButton
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://127.0.0.1:8000/api/users/register/', form);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError('Registration failed. Try a different username!');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="#1a237e">
        Register
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField
          label="Username"
          name="username"
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Email"
          name="email"
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          onChange={handleChange}
          fullWidth
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />
        <Button variant="contained" size="large" onClick={handleSubmit}
          sx={{
            borderRadius: 2, fontWeight: 'bold',
            background: 'linear-gradient(90deg, #1a237e, #1565c0)'
          }}>
          Register
        </Button>
        <Button href="/login">Already have an account? Login</Button>
      </Box>
    </Container>
  );
}

export default Register;