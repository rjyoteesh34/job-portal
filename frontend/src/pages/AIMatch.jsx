import { useState } from 'react';
import axios from 'axios';
import {
  Container, Typography, TextField, Button,
  Card, CardContent, Box, CircularProgress, Chip, Alert
} from '@mui/material';

function AIMatch() {
  const [skills, setSkills] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleMatch = async () => {
    if (!skills) {
      setError('Please enter your skills!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/ml/match/', {
        skills: skills
      });
      setMatches(res.data.matches);
    } catch (err) {
      setError('Error finding matches. Try again!');
    }
    setLoading(false);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>🤖 AI Job Matching</Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
        Enter your skills and our AI will find the best jobs for you!
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box display="flex" gap={2} mb={4}>
        <TextField
          label="Enter your skills (e.g. Python Django React)"
          variant="outlined"
          value={skills}
          onChange={e => setSkills(e.target.value)}
          fullWidth
        />
        <Button
          variant="contained"
          size="large"
          onClick={handleMatch}
          disabled={loading}
          sx={{ minWidth: 150 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Find Jobs'}
        </Button>
      </Box>

      {matches.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom>
            Top Matches for You 🎯
          </Typography>
          {matches.map((match, index) => (
            <Card key={index} elevation={3} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6">{match.title}</Typography>
                    <Typography color="textSecondary">{match.company}</Typography>
                  </Box>
                  <Chip
                    label={`${Math.round(match.score * 100)}% Match`}
                    color={match.score > 0.5 ? 'success' : 'warning'}
                  />
                </Box>
              </CardContent>
            </Card>
          ))}
        </>
      )}

      {matches.length === 0 && !loading && skills && (
        <Typography color="textSecondary">
          No matches found. Try different skills!
        </Typography>
      )}
    </Container>
  );
}

export default AIMatch;