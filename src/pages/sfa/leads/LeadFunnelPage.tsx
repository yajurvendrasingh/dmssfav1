import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const LeadFunnelPage = () => {
  const funnelData = [
    { stage: 'New', count: 25, value: '₹12,50,000' },
    { stage: 'Qualified', count: 18, value: '₹9,00,000' },
    { stage: 'In Discussion', count: 12, value: '₹6,00,000' },
    { stage: 'Negotiation', count: 8, value: '₹4,00,000' },
    { stage: 'Won', count: 5, value: '₹2,50,000' },
    { stage: 'Lost', count: 3, value: '₹1,50,000' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Lead Funnel
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Visualize lead progression through stages
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
              mb: 1.5,
              backgroundColor: '#ffffff',
              boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#344767' }}>
                Lead Stage Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={funnelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="stage" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#5e72e4" name="Lead Count" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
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
                Funnel Summary
              </Typography>
              <Grid container spacing={2}>
                {funnelData.map((item, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 1,
                        backgroundColor: '#ffffff',
                      }}
                    >
                      <Typography variant="body2" sx={{ color: '#8392ab', mb: 1 }}>
                        {item.stage}
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 600, color: '#344767', mb: 0.5 }}>
                        {item.count}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#8392ab' }}>
                        {item.value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LeadFunnelPage;

