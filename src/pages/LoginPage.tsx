import { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Divider,
  Alert,
  Container,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTenant } from '../context/TenantContext';
import { LockOutlined, TrendingUp, Analytics, Security } from '@mui/icons-material';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, organization } = useAuth();
  const { setCurrentOrganization } = useTenant();
  const [formData, setFormData] = useState({
    accessKey: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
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
    setLoading(true);

    try {
      // SaaS: Login with organization context
      // The login function in AuthContext now handles organization setup
      await login(formData.email, formData.password);
      
      // Ensure TenantContext is synced with AuthContext organization
      // This is handled automatically, but we verify here
      if (organization) {
        setCurrentOrganization(organization);
      }
      
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container component="main" sx={{ height: '100vh', overflow: 'hidden' }}>
      {/* Left Side - Modern Gradient Background */}
      <Grid
        item
        xs={false}
        sm={5}
        md={7}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 3, md: 4 },
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'move 20s linear infinite',
            '@keyframes move': {
              '0%': { transform: 'translate(0, 0)' },
              '100%': { transform: 'translate(50px, 50px)' },
            },
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 500 }}>
          <Box
            sx={{
              mb: 4,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
              }}
            >
              <LockOutlined sx={{ fontSize: 60, color: 'white' }} />
            </Box>
          </Box>
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Welcome Back
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}>
            Streamline Your Distribution Management
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box sx={{ textAlign: 'center' }}>
              <Analytics sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="body2">Analytics</Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="body2">Growth</Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Security sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="body2">Secure</Typography>
            </Box>
          </Box>
        </Box>
      </Grid>

      {/* Right Side - Login Form */}
      <Grid
        item
        xs={12}
        sm={7}
        md={5}
        component={Paper}
        elevation={0}
        square
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 4, md: 6 },
          backgroundColor: '#ffffff',
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ width: '100%', maxWidth: 450 }}>
            <Box sx={{ mb: 4 }}>
              <Typography component="p" variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Welcome
              </Typography>
              <Typography component="h1" variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.01em' }}>
                Sign in
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enter your credentials to access your account
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
              {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              <TextField
                label="Enter Access Key"
                margin="normal"
                required
                fullWidth
                id="accessKey"
                name="accessKey"
                autoComplete="off"
                autoFocus
                variant="outlined"
                value={formData.accessKey}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <TextField
                label="Enter your username or email address"
                margin="normal"
                required
                fullWidth
                id="email"
                name="email"
                autoComplete="email"
                variant="outlined"
                value={formData.email}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <TextField
                label="Enter your Password"
                margin="normal"
                required
                fullWidth
                name="password"
                type="password"
                id="password"
                autoComplete="current-password"
                variant="outlined"
                value={formData.password}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <Box sx={{ textAlign: 'right', mb: 3 }}>
                <Link
                  component={RouterLink}
                  to="/forgot-password"
                  variant="body2"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 600,
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                size="large"
                sx={{
                  py: 1.5,
                  mb: 2,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  OR
                </Typography>
              </Divider>

              <Button
                fullWidth
                variant="outlined"
                component={RouterLink}
                to="/otp-login"
                size="large"
                sx={{
                  py: 1.5,
                  mb: 2,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    bgcolor: 'rgba(99, 102, 241, 0.04)',
                  },
                }}
              >
                Login with OTP
              </Button>

              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  No Account?{' '}
                  <Link
                    component={RouterLink}
                    to="/signup"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 600,
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    Sign up
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Grid>
    </Grid>
  );
};

export default LoginPage;
