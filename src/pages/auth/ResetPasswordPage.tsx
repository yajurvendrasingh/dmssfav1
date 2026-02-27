import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);

    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }, 1000);
  };

  if (!token) {
    return (
      <Grid container component="main" sx={{ height: '100vh', overflow: 'hidden' }}>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
          }}
        >
          <Alert severity="error" sx={{ mb: 2 }}>
            Invalid or missing reset token
          </Alert>
          <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>
            Back to Login
          </Link>
        </Grid>
      </Grid>
    );
  }

  return (
    <Grid container component="main" sx={{ height: '100vh', overflow: 'hidden' }}>
      <Grid
        item
        xs={false}
        sm={5}
        md={7}
        sx={{
          backgroundColor: '#007bff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 3, md: 4 },
          color: 'white',
        }}
      >
        <LockOutlinedIcon sx={{ fontSize: { xs: 100, sm: 120, md: 150 }, mb: 2 }} />
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 'medium' }}>
          Set New Password
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'center' }}>
          Please enter your new password below.
        </Typography>
      </Grid>

      <Grid
        item
        xs={12}
        sm={7}
        md={5}
        component={Paper}
        elevation={6}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 4, md: 6 },
          borderRadius: { sm: '2rem 0 0 2rem' },
          backgroundColor: 'white',
          height: '100%',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
            Reset Password
          </Typography>

          {success ? (
            <Alert severity="success" sx={{ mb: 2 }}>
              Password has been reset successfully. Redirecting to login...
            </Alert>
          ) : (
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              <TextField
                label="New Password"
                margin="normal"
                required
                fullWidth
                name="password"
                type="password"
                id="password"
                autoFocus
                variant="outlined"
                value={formData.password}
                onChange={handleChange}
                sx={{ mb: 2 }}
                InputProps={{ sx: { borderRadius: '8px' } }}
              />

              <TextField
                label="Confirm Password"
                margin="normal"
                required
                fullWidth
                name="confirmPassword"
                type="password"
                id="confirmPassword"
                variant="outlined"
                value={formData.confirmPassword}
                onChange={handleChange}
                sx={{ mb: 2 }}
                InputProps={{ sx: { borderRadius: '8px' } }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  backgroundColor: '#007bff',
                  color: 'white',
                  py: 1.5,
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 'medium',
                  mb: 2,
                  '&:hover': {
                    backgroundColor: '#0056b3',
                  },
                }}
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </Button>

              <Box sx={{ textAlign: 'center' }}>
                <Link
                  to="/login"
                  style={{
                    color: '#007bff',
                    textDecoration: 'none',
                    fontWeight: 'medium',
                  }}
                >
                  Back to Login
                </Link>
              </Box>
            </Box>
          )}
        </Box>
      </Grid>
    </Grid>
  );
};

export default ResetPasswordPage;

