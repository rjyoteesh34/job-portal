import { Box, Container, Typography, Grid } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';

function Footer() {
  return (
    <Box sx={{
      background: 'linear-gradient(90deg, #1a237e 0%, #1565c0 100%)',
      color: 'white', py: 6, mt: 'auto'
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>

          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <WorkIcon />
              <Typography variant="h6" fontWeight="bold">JobPortal</Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Connecting talented professionals with top companies across India.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Quick Links</Typography>
            {['Browse Jobs', 'AI Match', 'Register', 'Login'].map((item, i) => (
              <Typography key={i} variant="body2" sx={{ mb: 1, opacity: 0.8, cursor: 'pointer',
                '&:hover': { opacity: 1 } }}>
                {item}
              </Typography>
            ))}
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Contact</Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
              📧 support@jobportal.com
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
              📞 +91 98765 43210
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              📍 Hyderabad, India
            </Typography>
          </Grid>

        </Grid>

        {/* Bottom */}
        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.2)', mt: 4, pt: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © 2026 JobPortal. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;