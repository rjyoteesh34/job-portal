import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import JobList from './components/JobList';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AIMatch from './pages/AIMatch';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';

function App() {
  return (
    <BrowserRouter>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/aimatch" element={<AIMatch />} />
            <Route path="/career" element={<Home />} />
            <Route path="/settings" element={<Home />} />
            <Route path="/faqs" element={<Home />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  );
}

export default App;