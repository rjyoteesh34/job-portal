import { Box, Container, Typography, Button, Grid, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SearchIcon from '@mui/icons-material/Search';

function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{
        background: 'linear-gradient(135deg, #1a237e 0%, #1565c0 50%, #0288d1 100%)',
        color: 'white', py: 12, textAlign: 'center'
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Find Your Dream Job Today
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4 }}>
            Connect with top companies and discover opportunities that match your skills
          </Typography>
          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button component={Link} to="/jobs" variant="contained" size="large"
              sx={{
                background: 'white', color: '#1a237e', fontWeight: 'bold',
                px: 4, py: 1.5, borderRadius: 3,
                '&:hover': { background: '#e3f2fd' }
              }}>
              Browse Jobs
            </Button>
            <Button component={Link} to="/aimatch" variant="outlined" size="large"
              sx={{
                color: 'white', borderColor: 'white', fontWeight: 'bold',
                px: 4, py: 1.5, borderRadius: 3,
                '&:hover': { background: 'rgba(255,255,255,0.1)' }
              }}>
              AI Job Match
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ background: '#f5f7fa', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center"  sx={{ display: 'flex', flexWrap: 'nowrap' }}>
            {[
              { icon: <WorkIcon sx={{ fontSize: 40, color: '#1565c0' }} />, number: '500+', label: 'Jobs Available' },
              { icon: <PeopleIcon sx={{ fontSize: 40, color: '#1565c0' }} />, number: '1000+', label: 'Companies' },
              { icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: '#1565c0' }} />, number: 'AI', label: 'Powered Matching' },
            ].map((stat, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper elevation={0} sx={{
                  p: 4, textAlign: 'center', borderRadius: 3,
                  border: '1px solid #e0e0e0',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }
                }}>
                  {stat.icon}
                  <Typography variant="h4" fontWeight="bold" color="#1a237e" mt={1}>
                    {stat.number}
                  </Typography>
                  <Typography color="textSecondary">{stat.label}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" textAlign="center" color="#1a237e" mb={6}>
            Why Choose JobPortal?
          </Typography>
          <Grid container spacing={4} sx={{ display: 'flex', flexWrap: 'nowrap' }}>
            {[
              { icon: <SearchIcon sx={{ fontSize: 40, color: '#1565c0' }} />, title: 'Smart Search', desc: 'Filter jobs by location, salary, and skills to find the perfect match.' },
              { icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: '#1565c0' }} />, title: 'AI Matching', desc: 'Our AI analyzes your skills and matches you with the most relevant jobs.' },
              { icon: <WorkIcon sx={{ fontSize: 40, color: '#1565c0' }} />, title: 'Easy Apply', desc: 'Apply to jobs with a single click and track your applications easily.' },
            ].map((feature, i) => (
              <Grid item xs={4} key={i}>
                <Paper elevation={0} sx={{
                  p: 4, borderRadius: 3, height: '100%',
                  border: '1px solid #e0e0e0', textAlign: 'center',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)', borderColor: '#1565c0' }
                }}>
                  {feature.icon}
                  <Typography variant="h6" fontWeight="bold" mt={2} mb={1}>
                    {feature.title}
                  </Typography>
                  <Typography color="textSecondary">{feature.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{
        background: 'linear-gradient(135deg, #1a237e, #1565c0)',
        color: 'white', py: 8, textAlign: 'center'
      }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Ready to Find Your Dream Job?
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4 }}>
            Join thousands of job seekers who found their perfect job through JobPortal
          </Typography>
          <Button component={Link} to="/register" variant="contained" size="large"
            sx={{
              background: 'white', color: '#1a237e', fontWeight: 'bold',
              px: 6, py: 1.5, borderRadius: 3,
              '&:hover': { background: '#e3f2fd' }
            }}>
            Get Started Free
          </Button>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;