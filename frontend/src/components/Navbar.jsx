import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import WorkIcon from '@mui/icons-material/Work';

function Navbar() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    const checkToken = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', checkToken);
    checkToken();
    return () => window.removeEventListener('storage', checkToken);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/login');
  };

  return (
    <AppBar position="static" elevation={0} sx={{
      background: 'linear-gradient(90deg, #1a237e 0%, #1565c0 100%)',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 1 }}>
          {/* Logo */}
          <Box display="flex" alignItems="center" sx={{ flexGrow: 1 }}>
            <WorkIcon sx={{ mr: 1, fontSize: 28 }} />
            <Typography variant="h6" fontWeight="bold" component={Link} to="/"
              sx={{ textDecoration: 'none', color: 'white', letterSpacing: 1 }}>
              JobPortal
            </Typography>
          </Box>

          {/* Nav Links */}
          <Box display="flex" alignItems="center" gap={1}>
            <Button color="inherit" component={Link} to="/"
              sx={{ fontWeight: 500, '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
              Jobs
            </Button>
            <Button color="inherit" component={Link} to="/aimatch"
              sx={{ fontWeight: 500, '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
              AI Match
            </Button>
            {token ? (
              <>
                <Button color="inherit" component={Link} to="/dashboard"
                  sx={{ fontWeight: 500, '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
                  Dashboard
                </Button>
                <Button onClick={handleLogout} variant="outlined"
                  sx={{ color: 'white', borderColor: 'white', ml: 1,
                    '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login"
                  sx={{ fontWeight: 500, '&:hover': { background: 'rgba(255,255,255,0.1)' } }}>
                  Login
                </Button>
                <Button component={Link} to="/register" variant="contained"
                  sx={{ ml: 1, background: 'white', color: '#1565c0', fontWeight: 'bold',
                    '&:hover': { background: '#e3f2fd' } }}>
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;