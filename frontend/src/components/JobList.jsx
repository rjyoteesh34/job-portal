import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Card, CardContent, Typography,
  Chip, Box, CircularProgress, TextField,
  MenuItem, Select, FormControl, InputLabel, Button
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import WorkIcon from '@mui/icons-material/Work';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/jobs/list/')
      .then(res => {
        setJobs(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let results = jobs;
    if (search) {
      results = results.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (location) {
      results = results.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    if (salary) {
      results = results.filter(job => job.salary >= parseInt(salary));
    }
    setFiltered(results);
  }, [search, location, salary, jobs]);

  const handleApply = (jobId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to apply!');
      window.location.href = '/login';
      return;
    }
    navigate(`/jobs/${jobId}?apply=true`);
  };

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={5}>
      <CircularProgress />
    </Box>
  );

  return (
    <Box sx={{ background: '#f5f7fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">

        {/* Header */}
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" fontWeight="bold" color="#1a237e">
            Find Your Dream Job
          </Typography>
          <Typography variant="h6" color="textSecondary" mt={1}>
            {filtered.length} jobs available
          </Typography>
        </Box>

        {/* Search & Filter */}
        <Box display="flex" gap={2} mb={4} flexWrap="wrap"
          sx={{ background: 'white', p: 3, borderRadius: 3, boxShadow: 1 }}>
          <TextField
            label="Search by title or company"
            variant="outlined"
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ flexGrow: 1, minWidth: 200 }}
          />
          <TextField
            label="Filter by location"
            variant="outlined"
            value={location}
            onChange={e => setLocation(e.target.value)}
            sx={{ minWidth: 150 }}
          />
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Min Salary</InputLabel>
            <Select value={salary} label="Min Salary"
              onChange={e => setSalary(e.target.value)}>
              <MenuItem value="">Any</MenuItem>
              <MenuItem value="30000">₹30,000+</MenuItem>
              <MenuItem value="50000">₹50,000+</MenuItem>
              <MenuItem value="70000">₹70,000+</MenuItem>
              <MenuItem value="90000">₹90,000+</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Job Cards */}
        {filtered.length === 0 ? (
          <Box textAlign="center" mt={5}>
            <WorkIcon sx={{ fontSize: 60, color: '#ccc' }} />
            <Typography variant="h6" color="textSecondary">No jobs found!</Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {filtered.map(job => (
              <Box key={job.id} sx={{ width: 'calc(50% - 12px)', display: 'flex' }}>
                <Card elevation={0} sx={{
                  borderRadius: 3,
                  border: '1px solid #e0e0e0',
                  transition: 'all 0.3s',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  minHeight: '420px',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    transform: 'translateY(-4px)',
                    borderColor: '#1565c0'
                  }
                }}>
                  <CardContent sx={{
                    p: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1
                  }}>
                    {/* Title */}
                    <Typography variant="h6" fontWeight="bold" color="#1a237e">
                      {job.title}
                    </Typography>

                    {/* Company */}
                    <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                      <BusinessIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="textSecondary">
                        {job.company}
                      </Typography>
                    </Box>

                    {/* Location */}
                    <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                      <LocationOnIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="textSecondary">
                        {job.location}
                      </Typography>
                    </Box>

                    {/* Salary */}
                    {job.salary && (
                      <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                        <CurrencyRupeeIcon fontSize="small" color="primary" />
                        <Chip
                          label={`₹${Number(job.salary).toLocaleString('en-IN')}`}
                          color="primary" size="small" variant="outlined"
                        />
                      </Box>
                    )}

                    {/* Experience */}
                    {job.experience && (
                      <Typography variant="body2" color="textSecondary" mt={0.5}>
                        🗓 {job.experience}
                      </Typography>
                    )}

                    {/* Tags */}
                    {job.tags && (
                      <Box display="flex" flexWrap="wrap" gap={0.5} mt={1}>
                        {job.tags.split(',').map((tag, i) => (
                          <Chip key={i} label={tag.trim()} size="small" variant="outlined" />
                        ))}
                      </Box>
                    )}

                    {/* Rating */}
                    {job.rating && (
                      <Typography variant="body2" color="textSecondary" mt={0.5}>
                        ⭐ {job.rating}
                      </Typography>
                    )}

                    {/* Description */}
                    <Typography variant="body2" color="textSecondary"
                      sx={{ mt: 2, lineHeight: 1.6, flexGrow: 1 }}>
                      {job.description.substring(0, 120)}...
                    </Typography>

                    {/* Apply Button - always at bottom */}
                    <Box sx={{ mt: 'auto', pt: 2, display: 'flex', gap: 1 }}>
  <Button variant="outlined" fullWidth
    onClick={() => navigate(`/jobs/${job.id}`)}
    sx={{ borderRadius: 2, fontWeight: 'bold', borderColor: '#1565c0', color: '#1565c0' }}>
    View Details
  </Button>
  <Button variant="contained" fullWidth
    onClick={() => handleApply(job.id)}
    sx={{
      borderRadius: 2, fontWeight: 'bold',
      background: 'linear-gradient(90deg, #1a237e, #1565c0)',
      '&:hover': { background: 'linear-gradient(90deg, #1565c0, #1a237e)' }
    }}>
    Apply Now
  </Button>
</Box>
                  </CardContent>
                </Card>
                </Box>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default JobList;