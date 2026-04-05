import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container, Typography, Box, Alert, Grid, Paper,
  Avatar, Chip, Button, TextField, CircularProgress,
  Divider, MenuItem, Select, FormControl, InputLabel,
  LinearProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import AddIcon from '@mui/icons-material/Add';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import BarChartIcon from '@mui/icons-material/BarChart';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PeopleIcon from '@mui/icons-material/People';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('');
  const [activeTab, setActiveTab] = useState('edit');
  const [stats, setStats] = useState({ search_appearances: 0, recruiter_actions: 0 });
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    skills: '', phone: '', bio: '', role: 'seeker',
    education: '', employment: '', languages: '',
    internships: '', projects: '', accomplishments: ''
  });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    axios.get('http://127.0.0.1:8000/api/users/profile/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setProfile(res.data);
        setForm({
          skills: res.data.skills || '',
          phone: res.data.phone || '',
          bio: res.data.bio || '',
          role: res.data.role || 'seeker',
          education: res.data.education || '',
          employment: res.data.employment || '',
          languages: res.data.languages || '',
          internships: res.data.internships || '',
          projects: res.data.projects || '',
          accomplishments: res.data.accomplishments || ''
        });
        setLoading(false);
        axios.get('http://127.0.0.1:8000/api/users/stats/', {
          headers: { Authorization: `Bearer ${token}` }
        }).then(statsRes => {
          setStats(statsRes.data);
        });
        axios.get('http://127.0.0.1:8000/api/users/my-applications/', {
          headers: { Authorization: `Bearer ${token}` }
        }).then(appRes => {
          setApplications(appRes.data);
        });
      })
      .catch(() => {
        setError('Session expired. Please login again!');
        setTimeout(() => navigate('/login'), 2000);
      });
  }, [navigate, token]);

  const handleSave = async () => {
    try {
      const res = await axios.patch(
        'http://127.0.0.1:8000/api/users/profile/',
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(res.data);
      setActiveSection('');
      setSuccess('Saved successfully! ✅');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save. Please login again!');
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('resume', file);
    try {
      const res = await axios.patch(
        'http://127.0.0.1:8000/api/users/profile/',
        formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      );
      setProfile(res.data);
      setSuccess('Resume uploaded successfully! ✅');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to upload resume!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const getCompletion = () => {
    let score = 0;
    if (profile?.username) score += 10;
    if (profile?.phone) score += 10;
    if (profile?.bio) score += 15;
    if (profile?.skills) score += 15;
    if (profile?.education) score += 15;
    if (profile?.employment) score += 15;
    if (profile?.resume) score += 20;
    return score;
  };

  const quickLinks = [
    { label: 'My Applications', section: 'applications' },
    { label: 'Preference', section: 'preference' },
    { label: 'Education', section: 'education' },
    { label: 'Key Skills', section: 'skills' },
    { label: 'Languages', section: 'languages' },
    { label: 'Internships', section: 'internships' },
    { label: 'Projects', section: 'projects' },
    { label: 'Profile Summary', section: 'bio' },
    { label: 'Accomplishments', section: 'accomplishments' },
    { label: 'Employment', section: 'employment' },
    { label: 'Resume', section: 'resume' },
  ];

  const renderSection = (section, label, icon, field, multiline = true) => (
    <Paper elevation={0} id={section}
      sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box display="flex" alignItems="center" gap={1}>
          {icon}
          <Typography variant="h6" fontWeight="bold" color="#1a237e">{label}</Typography>
        </Box>
        {activeSection !== section ? (
          <Button startIcon={profile?.[field] ? <EditIcon /> : <AddIcon />}
            variant="text" color="primary"
            onClick={() => setActiveSection(section)}
            sx={{ fontWeight: 'bold' }}>
            {profile?.[field] ? 'Edit' : 'Add'}
          </Button>
        ) : (
          <Box display="flex" gap={1}>
            <Button startIcon={<SaveIcon />} variant="contained" size="small"
              onClick={handleSave}
              sx={{ borderRadius: 2, background: 'linear-gradient(90deg, #1a237e, #1565c0)' }}>
              Save
            </Button>
            <Button startIcon={<CancelIcon />} variant="outlined" size="small"
              onClick={() => setActiveSection('')} sx={{ borderRadius: 2 }}>
              Cancel
            </Button>
          </Box>
        )}
      </Box>
      {activeSection === section ? (
        <TextField fullWidth multiline={multiline} rows={multiline ? 3 : 1}
          value={form[field]}
          onChange={e => setForm({ ...form, [field]: e.target.value })}
          placeholder={`Add your ${label.toLowerCase()}...`}
          sx={{ mt: 2 }} />
      ) : (
        <Typography variant="body2" color="textSecondary" mt={1}>
          {profile?.[field] || `Talk about your ${label.toLowerCase()} here`}
        </Typography>
      )}
    </Paper>
  );

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={5}>
      <CircularProgress />
    </Box>
  );

  const completion = getCompletion();

  return (
    <Box sx={{ background: '#f5f7fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        {/* Top Tabs */}
        <Box display="flex" gap={3} mb={3} borderBottom="2px solid #e0e0e0">
          <Typography variant="subtitle1" fontWeight="bold"
            onClick={() => setActiveTab('edit')}
            sx={{
              pb: 1, cursor: 'pointer',
              color: activeTab === 'edit' ? '#1a237e' : 'textSecondary',
              borderBottom: activeTab === 'edit' ? '2px solid #1a237e' : 'none'
            }}>
            View & Edit
          </Typography>
          <Typography variant="subtitle1"
            onClick={() => setActiveTab('insights')}
            sx={{
              pb: 1, cursor: 'pointer',
              color: activeTab === 'insights' ? '#1a237e' : 'textSecondary',
              borderBottom: activeTab === 'insights' ? '2px solid #1a237e' : 'none',
              fontWeight: activeTab === 'insights' ? 'bold' : 'normal'
            }}>
            Activity Insights
          </Typography>
        </Box>

        {/* ACTIVITY INSIGHTS TAB */}
        {activeTab === 'insights' && (
          <Box>
            <Grid container spacing={3} mb={3}>
              {[
                { icon: <VisibilityIcon sx={{ fontSize: 40, color: '#1565c0' }} />, label: 'Search Appearances', value: stats.search_appearances, desc: 'Times your profile appeared in search' },
                { icon: <PeopleIcon sx={{ fontSize: 40, color: '#1565c0' }} />, label: 'Recruiter Actions', value: stats.recruiter_actions, desc: 'Times recruiters interacted with your profile' },
                { icon: <BarChartIcon sx={{ fontSize: 40, color: '#1565c0' }} />, label: 'Profile Completion', value: `${completion}%`, desc: 'Complete your profile to get more visibility' },
              ].map((stat, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Paper elevation={0} sx={{
                    p: 3, borderRadius: 3, border: '1px solid #e0e0e0',
                    textAlign: 'center',
                    '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }
                  }}>
                    {stat.icon}
                    <Typography variant="h4" fontWeight="bold" color="#1a237e" mt={1}>
                      {stat.value}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight="bold">{stat.label}</Typography>
                    <Typography variant="body2" color="textSecondary">{stat.desc}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={2}>
                💡 Tips to Improve Visibility
              </Typography>
              {[
                { done: !!profile?.skills, tip: 'Add your key skills to get noticed by recruiters' },
                { done: !!profile?.bio, tip: 'Write a profile summary to stand out' },
                { done: !!profile?.education, tip: 'Add your education details' },
                { done: !!profile?.employment, tip: 'Add your employment history' },
                { done: !!profile?.resume, tip: 'Upload your resume for better chances' },
                { done: !!profile?.phone, tip: 'Add your phone number for recruiters to contact you' },
              ].map((item, i) => (
                <Box key={i} display="flex" alignItems="center" gap={1} mb={1}>
                  <CheckCircleIcon fontSize="small"
                    sx={{ color: item.done ? '#4caf50' : '#ccc' }} />
                  <Typography variant="body2"
                    sx={{ textDecoration: item.done ? 'line-through' : 'none',
                      color: item.done ? 'textSecondary' : 'inherit' }}>
                    {item.tip}
                  </Typography>
                </Box>
              ))}
            </Paper>

            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0' }}>
              <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={2}>
                📊 Last 90 Days Activity
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper elevation={0} sx={{ p: 2, background: '#e3f2fd', borderRadius: 2, textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight="bold" color="#1565c0">
                      {stats.search_appearances}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">Search Appearances</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper elevation={0} sx={{ p: 2, background: '#e8f5e9', borderRadius: 2, textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight="bold" color="#2e7d32">
                      {stats.recruiter_actions}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">Recruiter Actions</Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        )}

        {/* VIEW & EDIT TAB */}
        {activeTab === 'edit' && (
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>

            {/* LEFT SIDEBAR */}
            <Box sx={{ width: '300px', flexShrink: 0 }}>

              <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 3 }}>
                <Box textAlign="center" mb={2}>
                  <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 1, bgcolor: '#1565c0' }}>
                    <PersonIcon sx={{ fontSize: 45 }} />
                  </Avatar>
                  <Typography variant="h6" fontWeight="bold">
                    {profile?.username || 'User'}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {profile?.role === 'recruiter' ? '🏢 Recruiter' : '👤 Job Seeker'}
                  </Typography>
                </Box>

                <Box mb={2}>
                  <Box display="flex" justifyContent="space-between" mb={0.5}>
                    <Typography variant="caption" color="textSecondary">Profile Completion</Typography>
                    <Typography variant="caption" fontWeight="bold" color="#1565c0">{completion}%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={completion}
                    sx={{
                      height: 6, borderRadius: 3,
                      '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg, #1a237e, #1565c0)' }
                    }} />
                </Box>

                <Paper elevation={0} sx={{ p: 2, background: '#f5f7fa', borderRadius: 2, mb: 2 }}>
                  <Typography variant="caption" color="textSecondary" display="block" mb={1}>
                    Last 90 days
                  </Typography>
                  <Box display="flex" justifyContent="space-between">
                    <Box textAlign="center">
                      <Typography variant="h6" fontWeight="bold" color="#1565c0">
                        {stats.search_appearances}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">Search Appearances</Typography>
                    </Box>
                    <Divider orientation="vertical" flexItem />
                    <Box textAlign="center">
                      <Typography variant="h6" fontWeight="bold" color="#1565c0">
                        {stats.recruiter_actions}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">Recruiter Actions</Typography>
                    </Box>
                  </Box>
                </Paper>
              </Paper>

              {/* Quick Links */}
              <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #e0e0e0', mb: 3, overflow: 'hidden' }}>
                <Typography variant="subtitle2" fontWeight="bold" color="#1a237e" px={2} pt={2} pb={1}>
                  Quick Links
                </Typography>
                {quickLinks.map((link, i) => (
                  <Box key={i} px={2} py={1}
                    onClick={() => {
                      setActiveSection(link.section);
                      document.getElementById(link.section)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    sx={{
                      cursor: 'pointer', borderTop: '1px solid #f0f0f0',
                      '&:hover': { background: '#f5f7fa', color: '#1565c0' }
                    }}>
                    <Typography variant="body2">{link.label}</Typography>
                  </Box>
                ))}
              </Paper>

              {/* Menu */}
              <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #e0e0e0', overflow: 'hidden' }}>
                {[
                  { icon: <AutoAwesomeIcon fontSize="small" />, label: 'AI Job Match', action: () => navigate('/aimatch') },
                  { icon: <WorkIcon fontSize="small" />, label: 'Browse Jobs', action: () => navigate('/jobs') },
                  { icon: <TrendingUpIcon fontSize="small" />, label: 'Career Guidance', action: () => navigate('/career') },
                  { icon: <SettingsIcon fontSize="small" />, label: 'Settings', action: () => navigate('/settings') },
                  { icon: <HelpIcon fontSize="small" />, label: 'FAQs', action: () => navigate('/faqs') },
                  { icon: <LogoutIcon fontSize="small" color="error" />, label: 'Logout', action: handleLogout },
                ].map((item, i) => (
                  <Box key={i} display="flex" alignItems="center" gap={2} px={2} py={1.5}
                    onClick={item.action}
                    sx={{
                      cursor: 'pointer', borderTop: i > 0 ? '1px solid #f0f0f0' : 'none',
                      '&:hover': { background: '#f5f7fa' },
                    }}>
                    {item.icon}
                    <Typography variant="body2" fontWeight={500}
                      color={item.label === 'Logout' ? '#e53935' : 'inherit'}>
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Paper>

            </Box>

            {/* RIGHT MAIN CONTENT */}
            <Box sx={{ flexGrow: 1 }}>

              {/* My Applications */}
              <Paper elevation={0} id="applications"
                sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 2 }}>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <WorkIcon color="primary" />
                  <Typography variant="h6" fontWeight="bold" color="#1a237e">
                    My Applications
                  </Typography>
                </Box>
                {applications.length === 0 ? (
                  <Typography variant="body2" color="textSecondary">
                    You haven't applied to any jobs yet!
                  </Typography>
                ) : (
                  <Box>
                    {applications.map((app, i) => (
                      <Box key={i} sx={{
                        p: 2, mb: 1, borderRadius: 2,
                        border: '1px solid #e0e0e0',
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', flexWrap: 'wrap', gap: 1
                      }}>
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {app.job_title}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {app.company} • {app.location}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Applied on {app.applied_at}
                          </Typography>
                        </Box>
                        <Chip
                          label={app.status.toUpperCase()}
                          color={
                            app.status === 'accepted' ? 'success' :
                            app.status === 'rejected' ? 'error' : 'warning'
                          }
                          size="small"
                        />
                      </Box>
                    ))}
                  </Box>
                )}
              </Paper>

              {/* Preference */}
              <Paper elevation={0} id="preference"
                sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" gap={1}>
                    <PersonIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold" color="#1a237e">Basic Info & Preference</Typography>
                  </Box>
                  {activeSection !== 'preference' ? (
                    <Button startIcon={<EditIcon />} variant="text" color="primary"
                      onClick={() => setActiveSection('preference')} sx={{ fontWeight: 'bold' }}>
                      Edit
                    </Button>
                  ) : (
                    <Box display="flex" gap={1}>
                      <Button startIcon={<SaveIcon />} variant="contained" size="small"
                        onClick={handleSave}
                        sx={{ borderRadius: 2, background: 'linear-gradient(90deg, #1a237e, #1565c0)' }}>
                        Save
                      </Button>
                      <Button startIcon={<CancelIcon />} variant="outlined" size="small"
                        onClick={() => setActiveSection('')} sx={{ borderRadius: 2 }}>
                        Cancel
                      </Button>
                    </Box>
                  )}
                </Box>
                {activeSection === 'preference' ? (
                  <Box display="flex" flexDirection="column" gap={2} mt={2}>
                    <TextField label="Phone Number" fullWidth value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })} />
                    <FormControl fullWidth>
                      <InputLabel>Role</InputLabel>
                      <Select value={form.role} label="Role"
                        onChange={e => setForm({ ...form, role: e.target.value })}>
                        <MenuItem value="seeker">👤 Job Seeker</MenuItem>
                        <MenuItem value="recruiter">🏢 Recruiter</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                ) : (
                  <Box mt={1}>
                    <Typography variant="body2" color="textSecondary">
                      📞 {profile?.phone || 'No phone added'}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      👤 {profile?.role === 'recruiter' ? 'Recruiter' : 'Job Seeker'}
                    </Typography>
                  </Box>
                )}
              </Paper>

              {renderSection('bio', 'Profile Summary', <DescriptionIcon color="primary" />, 'bio')}
              {renderSection('education', 'Education', <SchoolIcon color="primary" />, 'education')}

              {/* Key Skills */}
              <Paper elevation={0} id="skills"
                sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" gap={1}>
                    <CodeIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold" color="#1a237e">Key Skills</Typography>
                  </Box>
                  {activeSection !== 'skills' ? (
                    <Button startIcon={profile?.skills ? <EditIcon /> : <AddIcon />}
                      variant="text" color="primary"
                      onClick={() => setActiveSection('skills')} sx={{ fontWeight: 'bold' }}>
                      {profile?.skills ? 'Edit' : 'Add'}
                    </Button>
                  ) : (
                    <Box display="flex" gap={1}>
                      <Button startIcon={<SaveIcon />} variant="contained" size="small"
                        onClick={handleSave}
                        sx={{ borderRadius: 2, background: 'linear-gradient(90deg, #1a237e, #1565c0)' }}>
                        Save
                      </Button>
                      <Button startIcon={<CancelIcon />} variant="outlined" size="small"
                        onClick={() => setActiveSection('')} sx={{ borderRadius: 2 }}>
                        Cancel
                      </Button>
                    </Box>
                  )}
                </Box>
                {activeSection === 'skills' ? (
                  <TextField fullWidth value={form.skills}
                    onChange={e => setForm({ ...form, skills: e.target.value })}
                    placeholder="Python, Django, React, SQL"
                    sx={{ mt: 2 }} />
                ) : (
                  <Box display="flex" flexWrap="wrap" gap={1} mt={1}>
                    {profile?.skills ? (
                      profile.skills.split(',').map((skill, i) => (
                        <Chip key={i} label={skill.trim()} color="primary"
                          variant="outlined" size="small" sx={{ borderRadius: 2 }} />
                      ))
                    ) : (
                      <Typography variant="body2" color="textSecondary">
                        Add your key skills to get noticed by recruiters
                      </Typography>
                    )}
                  </Box>
                )}
              </Paper>

              {renderSection('languages', 'Languages', <LanguageIcon color="primary" />, 'languages', false)}
              {renderSection('internships', 'Internships', <BusinessCenterIcon color="primary" />, 'internships')}
              {renderSection('projects', 'Projects', <FolderIcon color="primary" />, 'projects')}
              {renderSection('accomplishments', 'Accomplishments', <EmojiEventsIcon color="primary" />, 'accomplishments')}
              {renderSection('employment', 'Employment', <WorkIcon color="primary" />, 'employment')}

              {/* Resume */}
              <Paper elevation={0} id="resume"
                sx={{ p: 3, borderRadius: 3, border: '1px solid #e0e0e0', mb: 2 }}>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <DescriptionIcon color="primary" />
                  <Typography variant="h6" fontWeight="bold" color="#1a237e">Resume</Typography>
                </Box>
                <Typography variant="body2" color="textSecondary" mb={2}>
                  Your resume is the first impression you make on potential employers.
                </Typography>
                {profile?.resume && (
                  <Box display="flex" alignItems="center" gap={1} mb={2}
                    sx={{ p: 2, background: '#f5f7fa', borderRadius: 2 }}>
                    <DescriptionIcon color="primary" fontSize="small" />
                    <Typography variant="body2" fontWeight="bold">Resume uploaded ✅</Typography>
                  </Box>
                )}
                <Box sx={{
                  border: '2px dashed #ccc', borderRadius: 2, p: 3,
                  textAlign: 'center', cursor: 'pointer',
                  '&:hover': { borderColor: '#1565c0', background: '#f5f7fa' }
                }}>
                  <input type="file" accept=".pdf,.doc,.docx,.rtf"
                    onChange={handleResumeUpload}
                    style={{ display: 'none' }} id="resume-upload" />
                  <label htmlFor="resume-upload" style={{ cursor: 'pointer' }}>
                    <Typography variant="body1" color="#1565c0" fontWeight="bold">
                      {profile?.resume ? 'Update Resume' : '+ Upload Resume'}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" display="block">
                      Supported formats: doc, docx, rtf, pdf, up to 2MB
                    </Typography>
                  </label>
                </Box>
              </Paper>

            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default Dashboard;