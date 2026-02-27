import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

const OtpLoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      // Mock successful login
      localStorage.setItem('token', 'mock-token');
      navigate('/dashboard');
    }, 1000);
  };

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
          Quick Login with OTP
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'center' }}>
          Enter your mobile number to receive a one-time password.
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
            {step === 'phone' ? 'OTP Login' : 'Enter OTP'}
          </Typography>

          <Box component="form" onSubmit={step === 'phone' ? handlePhoneSubmit : handleOtpSubmit} sx={{ mt: 1 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {step === 'phone' ? (
              <>
                <TextField
                  label="Mobile Number"
                  margin="normal"
                  required
                  fullWidth
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  autoFocus
                  variant="outlined"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  sx={{ mb: 2 }}
                  InputProps={{ sx: { borderRadius: '8px' } }}
                  placeholder="+91 1234567890"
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
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
              </>
            ) : (
              <>
                <TextField
                  label="Enter OTP"
                  margin="normal"
                  required
                  fullWidth
                  id="otp"
                  name="otp"
                  type="text"
                  autoFocus
                  variant="outlined"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  sx={{ mb: 2 }}
                  InputProps={{ sx: { borderRadius: '8px' } }}
                  placeholder="123456"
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
                  {loading ? 'Verifying...' : 'Verify & Login'}
                </Button>

                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  <Button
                    variant="text"
                    onClick={() => setStep('phone')}
                    sx={{ color: '#007bff', textTransform: 'none' }}
                  >
                    Resend OTP
                  </Button>
                </Box>
              </>
            )}

            <Box sx={{ textAlign: 'center' }}>
              <Link
                to="/login"
                style={{
                  color: '#007bff',
                  textDecoration: 'none',
                  fontWeight: 'medium',
                }}
              >
                Use Email Login Instead
              </Link>
            </Box>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default OtpLoginPage;

