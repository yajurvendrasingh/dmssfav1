import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'; // Placeholder for illustration

const SignupPage = () => {
  return (
    <Grid container component="main" sx={{ height: '100vh', overflow: 'hidden' }}>
      {/* Left Side - Blue background with Logo and Illustration (Same as LoginPage) */}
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
          justifyContent: 'space-between', 
          p: { xs: 2, sm: 3, md: 4 },
          color: 'white',
          position: 'relative',
        }}
      >
        <Typography variant="h4" component="h1" sx={{ alignSelf: 'flex-start', fontWeight: 'medium' }}>
          Your Logo
        </Typography>
        <Box sx={{ textAlign: 'center', mb: {xs: 4, sm: 8} }}> 
          <LockOutlinedIcon sx={{ fontSize: {xs: 100, sm: 120, md: 150}, mb: 2 }} /> 
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'medium' }}>
            Join Our Network
          </Typography>
          <Typography variant="body1">
            Create an account to start managing your distribution.
          </Typography>
        </Box>
        <Box /> 
      </Grid>

      {/* Right Side - Sign Up Form */}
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
          p: { xs: 3, sm: 4, md: 5 }, // Slightly adjusted padding for more fields
          borderRadius: { sm: '2rem 0 0 2rem' }, 
          backgroundColor: 'white',
          height: '100%',
          boxShadow: { sm: '-10px 0px 20px -5px rgba(0,0,0,0.1)'},
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 450, // Adjusted for potentially wider form due to 2 columns
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography component="p" variant="subtitle1" sx={{ color: 'text.secondary' }}>
              Welcome
            </Typography>
            <Typography component="p" variant="body2" sx={{ textAlign: 'right' }}>
              Have an Account?{' '}
              <Link href="/login" variant="body2" sx={{ color: '#007bff', fontWeight: 'medium' }}>
                Sign in
              </Link>
            </Typography>
          </Box>

          <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
            Sign up
          </Typography>

          <Box component="form" noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Enter Name"
                  name="name"
                  required
                  fullWidth
                  id="name"
                  autoFocus
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Enter Company Name"
                  name="companyName"
                  required
                  fullWidth
                  id="companyName"
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Enter Email"
                  name="email"
                  type="email"
                  required
                  fullWidth
                  id="email"
                  autoComplete="email"
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Enter Mobile No"
                  name="mobileNo"
                  type="tel"
                  required
                  fullWidth
                  id="mobileNo"
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Username"
                  name="username"
                  required
                  fullWidth
                  id="username"
                  autoComplete="username"
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  required
                  fullWidth
                  id="password"
                  autoComplete="new-password"
                  variant="outlined"
                  InputProps={{ sx: { borderRadius: '8px' } }}
                />
              </Grid>
            </Grid>
            
            <Box sx={{ textAlign: 'right', my: 2, width: '100%' }}> {/* Changed my for spacing */}
              <Link href="#" variant="body2" sx={{ color: '#007bff', fontWeight: 'medium' }}>
                Forgot Password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: '#007bff',
                color: 'white',
                py: 1.5,
                borderRadius: '8px',
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 'medium',
                mt: 1, // Adjusted margin top
                '&:hover': {
                  backgroundColor: '#0056b3',
                },
              }}
            >
              Sign up
            </Button>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default SignupPage; 