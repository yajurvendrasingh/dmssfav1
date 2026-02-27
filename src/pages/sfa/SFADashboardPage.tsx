import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  LocationOn,
  PersonAdd,
  EventNote,
  ShoppingCart,
} from '@mui/icons-material';

const SFADashboardPage = () => {

  const stats = [
    {
      title: 'Planned Visits',
      value: '12',
      total: '15',
      icon: <LocationOn />,
      color: '#5e72e4',
    },
    {
      title: 'Open Leads',
      value: '8',
      total: '12',
      icon: <PersonAdd />,
      color: '#2dce89',
    },
    {
      title: 'Pending Follow-ups',
      value: '5',
      total: '10',
      icon: <EventNote />,
      color: '#fb6340',
    },
    {
      title: 'MTD Orders',
      value: '₹2,45,000',
      total: '₹3,00,000',
      icon: <ShoppingCart />,
      color: '#11cdef',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          SFA Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Overview of your sales force activities
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                backgroundColor: '#ffffff',
                boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1,
                      bgcolor: `${stat.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: stat.color,
                      mr: 2,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ color: '#8392ab', mb: 0.5 }}>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#344767' }}>
                      {stat.value}
                    </Typography>
                    {stat.total && (
                      <Typography variant="caption" sx={{ color: '#8392ab' }}>
                        of {stat.total}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 2 }}>
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767' }}>
              Quick Actions
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid #dee2e6',
                    borderRadius: 1,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: '#f8f9fa',
                      borderColor: '#5e72e4',
                    },
                  }}
                >
                  <LocationOn sx={{ fontSize: 32, color: '#5e72e4', mb: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Start Visit
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid #dee2e6',
                    borderRadius: 1,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: '#f8f9fa',
                      borderColor: '#5e72e4',
                    },
                  }}
                >
                  <PersonAdd sx={{ fontSize: 32, color: '#2dce89', mb: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Create Lead
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid #dee2e6',
                    borderRadius: 1,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: '#f8f9fa',
                      borderColor: '#5e72e4',
                    },
                  }}
                >
                  <EventNote sx={{ fontSize: 32, color: '#fb6340', mb: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Add Follow-up
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid #dee2e6',
                    borderRadius: 1,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: '#f8f9fa',
                      borderColor: '#5e72e4',
                    },
                  }}
                >
                  <ShoppingCart sx={{ fontSize: 32, color: '#11cdef', mb: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Create Order
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default SFADashboardPage;

