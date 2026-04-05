import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container, Typography, Box, Button, Chip,
  Paper, Divider, Alert, TextField, CircularProgress
} from '@mui/material';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import StarIcon from '@mui/icons-material/Star';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', coverLetter: '' });

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/jobs/${id}/`)
      .then(res => {
        setJob(res.data);
        setLoading(false);
        // Auto open form if ?apply=true
        if (location.search.includes('apply=true')) {
          setShowForm(true);
        }
      })
      .catch(() => setLoading(false));
  }, [id, location.search]);

  const handleApply = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Validate all fields
    if (!form.name.trim()) {
      setError('Please enter your full name!');
      return;
    }
    if (!form.email.trim()) {
      setError('Please enter your email!');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email!');
      return;
    }
    if (!form.phone.trim()) {
      setError('Please enter your phone number!');
      return;
    }
    if (!form.coverLetter.trim()) {
      setError('Please write a cover letter!');
      return;
    }
    if (!form.resume) {
      setError('Please upload your resume!');
      return;
    }

    setError('');
    setApplying(true);
    try {
      const formData = new FormData();
      formData.append('job', id);
      if (form.resume) formData.append('resume', form.resume);
      await axios.post(`http://127.0.0.1:8000/api/jobs/${id}/apply/`,
        formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      );
      setSuccess('Application submitted successfully! ✅');
      setShowForm(false);
    } catch (err) {
      if (err.response?.status === 400) {
        setError('You have already applied for this job!');
      } else {
        setError('Something went wrong. Please try again!');
      }
    }
    setApplying(false);
  };
  if (loading) return (
    <Box display="flex" justifyContent="center" mt={5}>
      <CircularProgress />
    </Box>
  );

  if (!job) return (
    <Container sx={{ mt: 4 }}>
      <Typography>Job not found!</Typography>
    </Container>
  );

  return (
    <Box sx={{ background: '#f5f7fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">

        {/* Back Button */}
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/jobs')}
          sx={{ mb: 2, color: '#1565c0' }}>
          Back to Jobs
        </Button>

        {/* Job Header */}
        <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e0e0e0', mb: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="h4" fontWeight="bold" color="#1a237e">
                {job.title}
              </Typography>

              <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                <BusinessIcon fontSize="small" color="action" />
                <Typography variant="h6" color="textSecondary">{job.company}</Typography>
              </Box>

              {job.rating && (
                <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                  <StarIcon fontSize="small" sx={{ color: '#f59e0b' }} />
                  <Typography variant="body2" color="textSecondary">{job.rating}</Typography>
                </Box>
              )}
            </Box>

            {/* Apply Button */}
            {!success && (
              <Button variant="contained" size="large"
                onClick={() => setShowForm(true)}
                sx={{
                  borderRadius: 3, fontWeight: 'bold', px: 4,
                  background: 'linear-gradient(90deg, #1a237e, #1565c0)',
                  '&:hover': { background: 'linear-gradient(90deg, #1565c0, #1a237e)' }
                }}>
                Apply Now
              </Button>
            )}
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Job Info */}
          <Box display="flex" flexWrap="wrap" gap={3}>
            <Box display="flex" alignItems="center" gap={0.5}>
              <LocationOnIcon fontSize="small" color="action" />
              <Typography variant="body2">{job.location}</Typography>
            </Box>
            {job.salary && (
              <Box display="flex" alignItems="center" gap={0.5}>
                <CurrencyRupeeIcon fontSize="small" color="primary" />
                <Typography variant="body2">
                  ₹{Number(job.salary).toLocaleString('en-IN')} per month
                </Typography>
              </Box>
            )}
            {job.experience && (
              <Box display="flex" alignItems="center" gap={0.5}>
                <WorkHistoryIcon fontSize="small" color="action" />
                <Typography variant="body2">{job.experience}</Typography>
              </Box>
            )}
          </Box>

          {/* Tags */}
          {job.tags && (
            <Box display="flex" flexWrap="wrap" gap={1} mt={2}>
              {job.tags.split(',').map((tag, i) => (
                <Chip key={i} label={tag.trim()} size="small"
                  sx={{ background: '#e3f2fd', color: '#1565c0' }} />
              ))}
            </Box>
          )}
        </Paper>

        {/* Success Message */}
        {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Application Form */}
        {showForm && (
          <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #1565c0', mb: 3 }}>
            <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={3}>
              📝 Application Form
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField label="Full Name" fullWidth
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
              <TextField label="Email" fullWidth
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} />
              <TextField label="Phone Number" fullWidth
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} />
              <TextField label="Cover Letter" fullWidth multiline rows={4}
                placeholder="Tell us why you are perfect for this role..."
                value={form.coverLetter}
                onChange={e => setForm({ ...form, coverLetter: e.target.value })} />
              
              <Box>
                <Typography variant="body2" color="textSecondary" mb={1}>
                  Upload Resume (PDF/DOC)
                </Typography>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={e => setForm({ ...form, resume: e.target.files[0] })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                />
              </Box>
              <Box display="flex" gap={2}>
                <Button variant="contained" size="large" onClick={handleApply}
                  disabled={applying} fullWidth
                  sx={{
                    borderRadius: 2, fontWeight: 'bold',
                    background: 'linear-gradient(90deg, #1a237e, #1565c0)',
                  }}>
                  {applying ? <CircularProgress size={24} color="inherit" /> : 'Submit Application'}
                </Button>
                <Button variant="outlined" size="large" onClick={() => setShowForm(false)}
                  fullWidth sx={{ borderRadius: 2 }}>
                  Cancel
                </Button>
              </Box>
            </Box>
          </Paper>
        )}

        {/* Job Description */}
        <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e0e0e0' }}>
          <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={2}>
            Job Description
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {job.description}
          </Typography>
        </Paper>

      </Container>
    </Box>
  );
}

export default JobDetail;